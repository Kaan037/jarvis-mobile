import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import * as Device from "expo-device";
import * as FileSystem from "expo-file-system";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { initDatabase } from "./src/storage/database";

export default function App() {
  const [ready, setReady] = useState(false);
  const [deviceLabel, setDeviceLabel] = useState("Cihaz bilgisi alınıyor");

  useEffect(() => {
    initDatabase()
      .then(() => {
        const model = [Device.manufacturer, Device.modelName].filter(Boolean).join(" ");
        setDeviceLabel(model || "Android / iOS cihazı");
        setReady(true);
      })
      .catch(() => setDeviceLabel("Yerel veritabanı başlatılamadı"));
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ExpoStatusBar style="light" />
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.eyebrow}>PERSONAL AI SYSTEM</Text>
        <Text style={styles.title}>JARVIS</Text>
        <Text style={styles.subtitle}>MOBILE INTELLIGENCE</Text>
        <View style={styles.coreOuter}><View style={styles.coreInner}><Text style={styles.coreText}>J</Text></View></View>
        <View style={styles.statusCard}>
          <View style={styles.dot} />
          <View><Text style={styles.cardTitle}>{ready ? "SİSTEM HAZIR" : "BAŞLATILIYOR"}</Text><Text style={styles.muted}>{ready ? "Yerel uygulama servisleri çalışıyor" : "Yerel hafıza hazırlanıyor..."}</Text></View>
        </View>
        <Text style={styles.section}>SİSTEM ÖZETİ</Text>
        <View style={styles.infoCard}><Text style={styles.label}>CİHAZ</Text><Text style={styles.value}>{deviceLabel}</Text><Text style={styles.label}>YAPAY ZEKÂ MOTORU</Text><Text style={styles.value}>Henüz model yüklenmedi</Text><Text style={styles.label}>BAĞLANTI</Text><Text style={styles.value}>Yerel özellikler için hazır</Text></View>
        <Text style={styles.footnote}>JARVIS verilerini varsayılan olarak cihazında tutacak şekilde tasarlanıyor.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#050914"}, container:{padding:24,paddingTop:34,alignItems:"center"},
  eyebrow:{color:"#4fbbff",letterSpacing:4,fontSize:10,fontWeight:"700"},title:{color:"#eaf7ff",fontSize:44,fontWeight:"200",letterSpacing:9,marginTop:8},
  subtitle:{color:"#6486a8",fontSize:10,letterSpacing:4,marginTop:2},coreOuter:{width:190,height:190,borderRadius:95,borderWidth:1,borderColor:"#176b9e",alignItems:"center",justifyContent:"center",marginVertical:36,backgroundColor:"#071a2b"},
  coreInner:{width:142,height:142,borderRadius:71,borderWidth:2,borderColor:"#39bfff",alignItems:"center",justifyContent:"center",backgroundColor:"#0a2942"},
  coreText:{fontSize:76,fontWeight:"200",color:"#9be4ff",textShadowColor:"#25aaff",textShadowRadius:18},
  statusCard:{width:"100%",backgroundColor:"#0b1728",borderColor:"#163b58",borderWidth:1,borderRadius:14,padding:18,flexDirection:"row",alignItems:"center",gap:14},
  dot:{width:10,height:10,borderRadius:5,backgroundColor:"#38d6a3"},cardTitle:{color:"#c8efff",fontSize:12,fontWeight:"700",letterSpacing:1.5},muted:{color:"#7895ae",fontSize:11,marginTop:5},
  section:{alignSelf:"flex-start",color:"#4fbbff",fontSize:10,letterSpacing:2,fontWeight:"700",marginTop:28,marginBottom:10},
  infoCard:{width:"100%",padding:18,borderRadius:14,backgroundColor:"#0b1422",borderWidth:1,borderColor:"#172b40"},
  label:{color:"#587d9e",fontSize:9,letterSpacing:1.5,marginTop:8},value:{color:"#d7e9f7",fontSize:14,marginTop:5},
  footnote:{color:"#536d84",fontSize:10,textAlign:"center",lineHeight:16,marginTop:22}
});