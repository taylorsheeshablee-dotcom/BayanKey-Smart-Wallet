#![no_std]

use soroban_sdk::{contract, contractevent, contractimpl, contracttype, Address, BytesN, Env, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct WalletProfile {
    pub wallet: Address,
    pub registrar: Address,
    pub phone_hash: BytesN<32>,
    pub barangay_hash: BytesN<32>,
    pub daily_cap: i128,
    pub spent_today: i128,
    pub guardian_threshold: u32,
    pub status: u32,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct SmsPayment {
    pub wallet: Address,
    pub destination: Address,
    pub amount: i128,
    pub command_hash: BytesN<32>,
    pub approved: bool,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Wallet(Address),
    Payment(BytesN<32>),
    Recovery(Address),
    Nullifier(BytesN<32>),
}

#[contractevent(topics = ["wallet_registered"])]
pub struct WalletRegistered {
    pub wallet: Address,
    pub registrar: Address,
}

#[contractevent(topics = ["payment_queued"])]
pub struct PaymentQueued {
    pub payment_id: BytesN<32>,
    pub wallet: Address,
    pub amount: i128,
}

#[contract]
pub struct LiteWalletGuard;

#[contractimpl]
impl LiteWalletGuard {
    pub fn __constructor(env: Env, admin: Address) {
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    pub fn register_wallet(env: Env, registrar: Address, wallet: Address, phone_hash: BytesN<32>, barangay_hash: BytesN<32>, daily_cap: i128, guardian_threshold: u32) -> WalletProfile {
        registrar.require_auth();
        let profile = WalletProfile { wallet: wallet.clone(), registrar: registrar.clone(), phone_hash, barangay_hash, daily_cap, spent_today: 0, guardian_threshold, status: 1 };
        env.storage().persistent().set(&DataKey::Wallet(wallet.clone()), &profile);
        WalletRegistered { wallet, registrar }.publish(&env);
        profile
    }

    pub fn queue_sms_payment(env: Env, wallet: Address, payment_id: BytesN<32>, destination: Address, amount: i128, command_hash: BytesN<32>) -> SmsPayment {
        wallet.require_auth();
        let mut profile: WalletProfile = env.storage().persistent().get(&DataKey::Wallet(wallet.clone())).unwrap();
        if profile.status != 1 || amount <= 0 || profile.spent_today + amount > profile.daily_cap {
            panic!("wallet guard blocked")
        }
        profile.spent_today += amount;
        let payment = SmsPayment { wallet: wallet.clone(), destination, amount, command_hash, approved: true };
        env.storage().persistent().set(&DataKey::Wallet(wallet.clone()), &profile);
        env.storage().persistent().set(&DataKey::Payment(payment_id.clone()), &payment);
        PaymentQueued { payment_id, wallet, amount }.publish(&env);
        payment
    }

    pub fn approve_recovery(env: Env, guardian: Address, wallet: Address, recovery_hash: BytesN<32>) {
        guardian.require_auth();
        env.storage().persistent().set(&DataKey::Recovery(wallet), &recovery_hash);
    }

    pub fn get_wallet(env: Env, wallet: Address) -> Option<WalletProfile> {
        env.storage().persistent().get(&DataKey::Wallet(wallet))
    }

    pub fn command_help(env: Env) -> String {
        String::from_str(&env, "SEND amount destination | BAL | TRUST asset")
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env};

    #[test]
    fn registers_wallet_profile() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let registrar = Address::generate(&env);
        let wallet = Address::generate(&env);
        let hash = BytesN::from_array(&env, &[6; 32]);
        let contract_id = env.register(LiteWalletGuard, (&admin,));
        let client = LiteWalletGuardClient::new(&env, &contract_id);
        let profile = client.register_wallet(&registrar, &wallet, &hash, &hash, &8000, &2);
        assert_eq!(profile.daily_cap, 8000);
    }
}
