

const cors = require('cors');
const express = require('express');
const bitcoin = require('bitcoinjs-lib');
const bip39 = require('bip39');
const bip32Factory = require('bip32').BIP32Factory;
const tinysecp = require('tiny-secp256k1');


const bip32 = bip32Factory(tinysecp);

const app = express();
app.use(cors());


const PORT = 3000;

app.get('/generate-wallet', async (req, res) => {
  try {
    const mnemonic = bip39.generateMnemonic();
    const seed = await bip39.mnemonicToSeed(mnemonic);
    const root = bip32.fromSeed(seed);

    const path = "m/44'/0'/0'/0/0";
    const child = root.derivePath(path);

    const pubkey = Buffer.from(child.publicKey);

    const { address } = bitcoin.payments.p2pkh({
      pubkey,
      network: bitcoin.networks.bitcoin,
    });

    res.json({
      mnemonic,
      address,
      publicKey: pubkey.toString('hex'),
      privateKey: child.toWIF(),
      path,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});






