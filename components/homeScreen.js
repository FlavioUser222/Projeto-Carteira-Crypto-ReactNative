import React, { useState, useEffect, useContext } from 'react';
import { View, TouchableOpacity, Text, FlatList, Modal, TextInput, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import i18n from '../components/i18n';
import { SimpleLineIcons, AntDesign } from 'react-native-vector-icons';
import { styles } from '../styles/styles'
import { walletContext } from './walletContext'



export default function HomeScreen({ navigation }) {
  const { t } = useTranslation()

  const [mnemonic, setMnemonic] = useState('');
  const [address, setAddress] = useState('');
  const [publicKey, setPublicKey] = useState('');
  const [privateKey, setPrivateKey] = useState('');
  const [saldo, setSaldo] = useState(0);
  const [confirmarCarteira, setConfirmarCarteira] = useState('');
  const { setWalletData } = useContext(walletContext);

  async function generateWallet() {
    try {
      let res = await fetch('http://localhost:3000/generate-wallet');
      let dados = await res.json();

      setMnemonic(dados.mnemonic || '');
      setAddress(dados.address || '');
      setPublicKey(dados.publicKey || '');
      setPrivateKey(dados.privateKey || '');
      setSaldo(dados.saldo || 0);


      setWalletData({
        address: dados.address || '',
        publicKey: dados.publicKey || '',
        privateKey: dados.privateKey || '',
        saldo: dados.saldo || 0,
        mnemonic: dados.mnemonic || ''
      });

    } catch (error) {
      console.error('Erro ao gerar carteira:', error);
    }
  }

  useEffect(() => {
    generateWallet();
  }, []);

  function verificarFrase() {
    if (confirmarCarteira.trim() === mnemonic.trim()) {
      navigation.navigate('Início');
    } else {
      Alert.alert("Frase secreta incorreta!");
    }
  }

  return (
    <View style={styles.container}>
      <View style={{ marginTop: 20 }}>
        <Text style={{ fontWeight: '600', fontSize: 20 }}>{t('Sua frase-secreta')}:</Text>
        <Text style={{ fontSize: 23, fontWeight: '700' }}>{mnemonic}</Text>
      </View>

      <View style={{ marginVertical: 20 }}>
        <TextInput
          placeholder={t("Digite a frase secreta")}
          onChangeText={(text) => setConfirmarCarteira(text)}
          value={confirmarCarteira}
          style={{
            borderWidth: 1,
            borderColor: '#5f5a5aff',
            padding: 45,
            marginBottom: 20,
            borderRadius: 10,
          }}
        />
        <TouchableOpacity onPress={verificarFrase} style={styles.buttons}>
          <Text style={styles.buttonText}>{t('Entrar na carteira')}</Text>
        </TouchableOpacity>

        <Text style={{ fontWeight: '500', marginTop: 20, fontSize: 23, paddingVertical: 10 }}>
          {t('Anote as palavras em um lugar seguro!')}
        </Text>
      </View>

      <View style={{ marginTop: 10 }}>
        <TouchableOpacity onPress={generateWallet} style={styles.buttons}>
          <Text style={styles.buttonText}>{t('Gerar nova frase')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

}
