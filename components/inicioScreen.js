import React, { useState, useEffect, useContext } from 'react';
import { View, TouchableOpacity, Text, FlatList, Modal, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import i18n from './i18n';
import { SimpleLineIcons, AntDesign } from 'react-native-vector-icons';
import { styles } from '../styles/styles'
import { walletContext } from './walletContext'
import * as ImagePicker from 'expo-image-picker';
import * as Clipboard from 'expo-clipboard';


export default function InicioScreen() {
  const { t } = useTranslation()

  let movimentacoesIniciais = [
    {
      id: 1,
      titulo: `${t('Transferencia enviada')}`,
      valor: -0.000001
    },
    {
      id: 2,
      titulo: `${t('Transferencia enviada')}`,
      valor: -0.000004
    },
    {
      id: 3,
      titulo: `${t('Transferencia recebida')}`,
      valor: +0.000001
    },

  ]


  const { walletData, setWalletData } = useContext(walletContext);
  const [foto, setFoto] = useState(null)
  const [modal, setModal] = useState(false)
  const [movimentacoes, setMovimentacoes] = useState(movimentacoesIniciais)

  const copiarEndereco = async () => {
    await Clipboard.setStringAsync(walletData.address)
    Alert.alert('Texto copiado para a área de transferência!')
  }
  const copiarChavepublica = async () => {
    await Clipboard.setStringAsync(walletData.publicKey)
    Alert.alert('Texto copiado para a área de transferência!')
  }
  const copiarChaveprivada = async () => {
    await Clipboard.setStringAsync(walletData.privateKey)
    Alert.alert('Texto copiado para a área de transferência!')
  }


  async function buscarSaldoReal(address) {
    try {
      const res = await fetch(`https://blockstream.info/api/address/${address}`);
      const data = await res.json();

      const totalRecebido = data.chain_stats.funded_txo_sum;
      const totalGasto = data.chain_stats.spent_txo_sum;
      const saldoSatoshis = totalRecebido - totalGasto;
      const saldoBTC = saldoSatoshis / 1e8;

      // Atualize o estado global
      setWalletData(prev => ({
        ...prev,
        saldo: saldoBTC,
      }));

    } catch (err) {
      console.error("Erro ao buscar saldo:", err);
    }
  }

  useEffect(() => {
    if (walletData.address) {
      buscarSaldoReal(walletData.address);
    }
  }, [walletData.address]);


  async function abrirCamera() {
    const captura = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    })
    if (!captura.canceled) {
      setFoto(captura.assets[0].uri)
    }

  }


  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.viewSaldo}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white' }}>{t('Carteira Crypto BTC')}</Text>
          <Text style={styles.textSaldo}>{t('Saldo')}: {walletData.saldo}</Text>
        </View>

        <View style={{ marginTop: 30 }}>
          <TouchableOpacity onPress={() => { setModal(true) }} style={styles.buttons}>
            <Text style={styles.buttonText}>{t('Ver endereço CRYPTO')}</Text>
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 50 }}>
          <View>
            <Text style={{ fontSize: 23, fontWeight: 600, padding: 10 }}>
              {t('Tranferencias concluídas')}
            </Text>

            <FlatList
              data={movimentacoes}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.movimentacoes}>
                  <Text style={{ color: "#000000ff" }}>{t(item.titulo)}</Text>
                  <Text style={{ color: item.valor > 0 ? "#48fc38ff" : "#f74c4cff" }}>
                    {item.valor > 0
                      ? `+ ${item.valor} BTC`
                      : `${item.valor} Monero`}
                  </Text>
                </View>
              )}
            />
          </View>
        </View>

        <Modal visible={modal} animationType='slide'>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={{ fontSize: 25, fontWeight: 'bold' }}>{t('Endereço e chaves')}</Text>
              <Text style={styles.text2}>{t('Endereço')}: {walletData.address}</Text>
              <TouchableOpacity onPress={() => { copiarEndereco() }}><Text>Copiar endereço</Text></TouchableOpacity>
              <Text style={styles.text2}>{t('Chave Pública')}: {walletData.publicKey}</Text>
              <TouchableOpacity onPress={() => { copiarChavepublica() }}><Text>Copiar chave publica</Text></TouchableOpacity>
              <Text style={styles.text2}>{t('Chave Privada')}: {walletData.privateKey}</Text>
              <TouchableOpacity onPress={() => { copiarChaveprivada() }}><Text>Copiar chave privada</Text></TouchableOpacity>
              <TouchableOpacity onPress={() => { setModal(false) }} style={styles.buttons}>
                <Text style={styles.buttonText}>{t('Sair')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        <TouchableOpacity onPress={abrirCamera} style={styles.buttonScan}>
          <Text style={styles.buttonText}>{t('Receber / Enviar Crypto')}</Text>
          <AntDesign name='qrcode' color={'white'} size={24} />
        </TouchableOpacity>
      </View>
    </View>
  );

}
