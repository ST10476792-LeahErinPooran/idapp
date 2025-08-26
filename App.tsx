import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';

export default function App() {
  return (
    <ImageBackground
      source={{
        uri: 'https://i.pinimg.com/736x/eb/9f/bc/eb9fbcc5a8211a780fe8941f53889661.jpg',
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.topContainer}>
        
        <Text style={styles.text}>Name: Leah Pooran</Text>
        <Text style={styles.text}>Student number: 10476792</Text>
        <Text style={styles.text}>Qualification: HMAWD</Text>
        <Text style={styles.text}>Photo of yourself:</Text>
        
        <Image
          source={{
            uri: 'https://i.pinimg.com/736x/25/09/0a/25090ac7fade4a2ad11f79f9adf9c2dd.jpg',
          }}
          style={styles.smallImage}
        />

        <Text style={[styles.text, styles.additionalInfo]}>
          Additional info: I enjoy playing video games and love animals
        </Text>

        <StatusBar style="auto" />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingTop: 60,
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f2b36',
    textAlign: 'center',
    marginVertical: 5,
  },
  smallImage: {
    width: 180,
    height: 180,
    borderRadius: 10,
    marginVertical: 10,
  },
  additionalInfo: {
    marginTop: 18,
    fontWeight: 'bold',
    fontSize: 22,
  },
});
