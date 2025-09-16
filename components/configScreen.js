import React, { useState } from 'react';
import { View, TouchableOpacity, Text, FlatList, Modal } from 'react-native';
import { useTranslation } from 'react-i18next';
import i18n from './i18n';
import { SimpleLineIcons } from 'react-native-vector-icons';
import { styles } from '../styles/styles'

export default function configScreen() {
    const { t } = useTranslation()

    const idiomas = ['Portugues PT-BR', 'Ingles EN', 'Espanhol ES']
    const inicialMoedas = ['Real R$', 'Dólar $', 'Euro €', 'Libra £']


    const [currentLanguage, setCurrentLanguage] = useState(i18n.language);

    const [modal2, setModal2] = useState(false)
    const [modal3, setModal3] = useState(false)
    const [modal4, setModal4] = useState(false)
    const [lingua, setLingua] = useState(idiomas)
    const [moeda, setMoeda] = useState(inicialMoedas)


    return (
        <View style={styles.container}>
            <View style={{ flex: 1, gap: 20, marginTop: 50 }}>

                <View>
                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }} onPress={() => { setModal2(true) }}>
                        <Text style={{ fontSize: 25 }}>{t('Moeda')}</Text>
                        <SimpleLineIcons size={14} name="arrow-right" color={'black'} />
                    </TouchableOpacity>
                </View>
                <View>
                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }} onPress={() => { setModal3(true) }}>
                        <Text style={{ fontSize: 25 }}>{t('Idioma')}</Text>
                        <SimpleLineIcons size={14} name="arrow-right" color={'black'} />
                    </TouchableOpacity>
                </View>
                <View>
                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 50 }} onPress={() => { setModal4(true) }}>
                        <Text style={{ fontSize: 25 }}>{t('Sobre')}</Text>
                        <SimpleLineIcons size={14} name="arrow-right" color={'black'} />
                    </TouchableOpacity>
                </View>
            </View>

            <Modal visible={modal2} animationType='slide'>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={{ fontSize: 25, fontWeight: 'bold' }}>{t('Moedas Disponíveis')}</Text>
                        <FlatList data={moeda} renderItem={({ item }) => (
                            <View>
                                <TouchableOpacity><Text style={{ fontSize: 20, fontWeight: '600' }}>{item}</Text></TouchableOpacity>
                            </View>
                        )} />
                        <TouchableOpacity onPress={() => { setModal2(false) }} style={styles.buttons}>
                            <Text style={styles.buttonText}>{t('Sair')}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <Modal visible={modal3} animationType='slide'>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={{ fontSize: 25, fontWeight: 'bold' }}>{t('Idiomas')}</Text>
                        <FlatList
                            data={lingua}  // ou idiomas
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    onPress={() => {
                                        let langCode = 'pt';
                                        if (item.includes('Portugues')) langCode = 'pt';
                                        else if (item.includes('Ingles')) langCode = 'en';
                                        else if (item.includes('Espanhol')) langCode = 'es';

                                        i18n.changeLanguage(langCode);
                                        setCurrentLanguage(langCode);
                                        setModal3(false);
                                    }}
                                >
                                    <Text style={{ fontSize: 20, fontWeight: '600' }}>{item}</Text>
                                </TouchableOpacity>
                            )}
                        />

                        <TouchableOpacity onPress={() => { setModal3(false) }} style={styles.buttons}>
                            <Text style={styles.buttonText}>{t('Sair')}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <Modal visible={modal4} animationType='slide'>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={{ fontSize: 25, fontWeight: 'bold' }}>{t('Sobre Nos')}</Text>
                        <Text style={{ fontSize: 20, fontWeight: '600' }}>Crypto Wallet</Text>
                        <Text style={{ fontSize: 17, fontWeight: '400' }}>Desenvolvido utilizando:React Native Nodejs e bitcoinjs-lib</Text>

                        <TouchableOpacity onPress={() => { setModal4(false) }} style={styles.buttons}>
                            <Text style={styles.buttonText}>{t('Sair')}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );


}
