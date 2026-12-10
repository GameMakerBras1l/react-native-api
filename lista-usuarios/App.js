
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  StatusBar
} from 'react-native';

export default function App() {

  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    buscarUsuarios();
  }, []);

  async function buscarUsuarios() {
    try {
      const resposta = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );

      if (!resposta.ok) {
        throw new Error('Erro ao consultar a API');
      }

      const dados = await resposta.json();

      setUsuarios(dados);

    } catch (error) {
      setErro('Não foi possível carregar os usuários.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>

      <StatusBar barStyle="dark-content" />

      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>
          Lista de usuários
        </Text>

        <Text style={styles.subtitulo}>
          Dados obtidos de uma API REST
        </Text>
      </View>

      {carregando ? (
        <ActivityIndicator
          size="large"
          color="#2563EB"
        />
      ) : erro ? (
        <Text style={styles.erro}>{erro}</Text>
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>

              <Text style={styles.nome}>
                {item.name}
              </Text>

              <Text style={styles.informacao}>
                E-mail: {item.email}
              </Text>

              <Text style={styles.informacao}>
                Cidade: {item.address.city}
              </Text>

            </View>
          )}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    paddingTop: 60
  },

  cabecalho: {
    backgroundColor: '#2563EB',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20
  },

  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },

  subtitulo: {
    color: '#DBEAFE',
    marginTop: 5
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    elevation: 2
  },

  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172033',
    marginBottom: 6
  },

  informacao: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4
  },

  erro: {
    color: '#DC2626',
    textAlign: 'center',
    fontSize: 16
  }

});
