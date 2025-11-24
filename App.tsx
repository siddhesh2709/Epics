import React, {useState} from 'react';
import {SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert} from 'react-native';

function App() {
  const [screen, setScreen] = useState('welcome');
  const [phone, setPhone] = useState('');
  const [otp, setOTP] = useState('');
  const [name, setName] = useState('');
  const [classVal, setClassVal] = useState('');
  const [stream, setStream] = useState('');

  if (screen === 'welcome') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.logo}>EPICS</Text>
          <Text style={styles.subtitle}>Empowering Progress in Career & Studies</Text>
          <Text style={styles.welcomeText}>Your personalized roadmap from Class 10th to your dream career</Text>
          <TouchableOpacity style={styles.primaryButton} onPress={() => setScreen('phone')}>
            <Text style={styles.buttonText}>Get Started </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === 'phone') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.formContainer}>
            <Text style={styles.title}>Enter Phone Number</Text>
            <Text style={styles.description}>We'll send you an OTP</Text>
            <View style={styles.phoneInput}>
              <Text style={styles.countryCode}>+91</Text>
              <TextInput style={styles.input} placeholder="10-digit number" keyboardType="phone-pad" maxLength={10} value={phone} onChangeText={setPhone} />
            </View>
            <TouchableOpacity style={styles.primaryButton} onPress={() => {phone.length === 10 ? (Alert.alert('OTP Sent!', 'Demo OTP: 123456'), setScreen('otp')) : Alert.alert('Error', 'Enter 10-digit number')}}>
              <Text style={styles.buttonText}>Send OTP</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === 'otp') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.formContainer}>
            <Text style={styles.title}>Enter OTP</Text>
            <Text style={styles.description}>Sent to +91 {phone}</Text>
            <TextInput style={[styles.input, styles.otpInput]} placeholder="123456" keyboardType="number-pad" maxLength={6} value={otp} onChangeText={setOTP} />
            <TouchableOpacity style={styles.primaryButton} onPress={() => {otp === '123456' ? (Alert.alert('Success!', 'Phone verified'), setScreen('profile')) : Alert.alert('Error', 'Wrong OTP. Try: 123456')}}>
              <Text style={styles.buttonText}>Verify OTP</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === 'profile') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.formContainer}>
            <Text style={styles.title}>Create Profile</Text>
            <Text style={styles.label}>Name</Text>
            <TextInput style={styles.input} placeholder="Your name" value={name} onChangeText={setName} />
            <Text style={styles.label}>Class</Text>
            <View style={styles.optionsContainer}>
              {['10th', '11th', '12th', '12th Pass'].map(c => (
                <TouchableOpacity key={c} style={[styles.optionButton, classVal === c && styles.optionSelected]} onPress={() => setClassVal(c)}>
                  <Text style={[styles.optionText, classVal === c && styles.optionTextSelected]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.label}>Stream</Text>
            <View style={styles.optionsContainer}>
              {['Science', 'Commerce', 'Arts'].map(s => (
                <TouchableOpacity key={s} style={[styles.optionButton, stream === s && styles.optionSelected]} onPress={() => setStream(s)}>
                  <Text style={[styles.optionText, stream === s && styles.optionTextSelected]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={styles.primaryButton} onPress={() => {name && classVal && stream ? (Alert.alert('Welcome!', 'Hi '+name+'! '), setScreen('dashboard')) : Alert.alert('Error', 'Fill all fields')}}>
              <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.dashboard}>
          <View style={styles.header}>
            <Text style={styles.greeting}>Welcome, {name}! </Text>
            <Text style={styles.subtitle}>Class {classVal}  {stream}</Text>
          </View>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Tasks</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>68%</Text>
              <Text style={styles.statLabel}>Progress</Text>
            </View>
          </View>
          <Text style={styles.sectionTitle}>Upcoming Exams</Text>
          {[{name:'JEE Main 2026',date:'Jan 25, 2026',cat:'Engineering'},{name:'NEET UG 2026',date:'May 3, 2026',cat:'Medical'},{name:'CLAT 2026',date:'Dec 1, 2025',cat:'Law'}].map((exam,i)=>(
            <View key={i} style={styles.card}>
              <Text style={styles.cardTitle}>{exam.name}</Text>
              <Text style={styles.cardSubtitle}>{exam.cat}</Text>
              <Text style={styles.cardDate}> {exam.date}</Text>
            </View>
          ))}
          <Text style={styles.sectionTitle}>Scholarships</Text>
          {[{name:'PM Scholarship',amount:'₹25,000/year',elig:'Class 10th 60%+'},{name:'INSPIRE Scholarship',amount:'₹80,000/year',elig:'Top 1% in 12th'}].map((s,i)=>(
            <View key={i} style={styles.card}>
              <Text style={styles.cardTitle}>{s.name}</Text>
              <Text style={styles.amount}>{s.amount}</Text>
              <Text style={styles.cardSubtitle}>{s.elig}</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.logoutButton} onPress={()=>{Alert.alert('Logged Out','See you!');setScreen('welcome');setPhone('');setOTP('');setName('');setClassVal('');setStream('')}}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:'#f5f5f5'},
  welcomeContainer:{flex:1,justifyContent:'center',alignItems:'center',padding:20,backgroundColor:'#6366F1'},
  logo:{fontSize:72,fontWeight:'900',color:'white',marginBottom:16},
  subtitle:{fontSize:14,color:'white',opacity:0.9,marginBottom:32},
  welcomeText:{fontSize:18,color:'white',textAlign:'center',marginBottom:48,paddingHorizontal:20},
  formContainer:{padding:24},
  title:{fontSize:28,fontWeight:'700',marginBottom:8,color:'#1f2937'},
  description:{fontSize:16,color:'#6b7280',marginBottom:32},
  phoneInput:{flexDirection:'row',gap:12,marginBottom:24},
  countryCode:{backgroundColor:'#f3f4f6',padding:16,borderRadius:12,fontSize:16,fontWeight:'600'},
  input:{flex:1,backgroundColor:'white',padding:16,borderRadius:12,fontSize:16,borderWidth:2,borderColor:'#e5e7eb'},
  otpInput:{textAlign:'center',fontSize:24,letterSpacing:8,fontWeight:'600'},
  primaryButton:{backgroundColor:'#6366F1',padding:16,borderRadius:12,alignItems:'center',marginTop:16},
  buttonText:{color:'white',fontSize:16,fontWeight:'600'},
  label:{fontSize:16,fontWeight:'600',marginTop:16,marginBottom:12,color:'#1f2937'},
  optionsContainer:{flexDirection:'row',gap:12,flexWrap:'wrap'},
  optionButton:{backgroundColor:'white',paddingVertical:12,paddingHorizontal:20,borderRadius:12,borderWidth:2,borderColor:'#e5e7eb'},
  optionSelected:{backgroundColor:'#EEF2FF',borderColor:'#6366F1'},
  optionText:{fontSize:14,fontWeight:'600',color:'#6b7280'},
  optionTextSelected:{color:'#6366F1'},
  dashboard:{padding:20},
  header:{backgroundColor:'#6366F1',padding:24,borderRadius:16,marginBottom:24},
  greeting:{fontSize:24,fontWeight:'700',color:'white',marginBottom:8},
  statsContainer:{flexDirection:'row',gap:16,marginBottom:24},
  statCard:{flex:1,backgroundColor:'white',padding:20,borderRadius:12,alignItems:'center'},
  statNumber:{fontSize:32,fontWeight:'700',color:'#6366F1'},
  statLabel:{fontSize:14,color:'#6b7280',marginTop:4},
  sectionTitle:{fontSize:18,fontWeight:'700',marginBottom:16,marginTop:8,color:'#1f2937'},
  card:{backgroundColor:'white',padding:16,borderRadius:12,marginBottom:12},
  cardTitle:{fontSize:16,fontWeight:'600',marginBottom:4,color:'#1f2937'},
  cardSubtitle:{fontSize:14,color:'#6b7280',marginBottom:8},
  cardDate:{fontSize:14,color:'#f59e0b',fontWeight:'600'},
  amount:{fontSize:18,fontWeight:'700',color:'#10b981',marginVertical:8},
  logoutButton:{backgroundColor:'#ef4444',padding:16,borderRadius:12,alignItems:'center',marginTop:32},
  logoutText:{color:'white',fontSize:16,fontWeight:'600'},
});

export default App;
