import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as Speech from "expo-speech";
import React, { useEffect, useState } from "react";
import {
	Dimensions,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
	const [currentTime, setCurrentTime] = useState(new Date());

	useEffect(() => {
		const timer = setInterval(() => {
			setCurrentTime(new Date());
		}, 1000);
		return () => clearInterval(timer);
	}, []);

	const engToBdNum = (str: string | number) => {
		const bdNums = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
		return str.toString().replace(/\d/g, (d) => bdNums[parseInt(d)]);
	};

	const formatDisplayTime = (date: Date) => {
		let hours = date.getHours();
		const minutes = date.getMinutes();
		const ampm = hours >= 12 ? "PM" : "AM";
		hours = hours % 12;
		hours = hours ? hours : 12;
		const paddedMinutes = minutes < 10 ? "0" + minutes : minutes;
		const timeStr = `${hours}:${paddedMinutes}`;
		return `${engToBdNum(timeStr)} ${ampm}`;
	};

	const formatDisplayDate = (date: Date) => {
		const bdDays = [
			"রবিবার",
			"সোমবার",
			"মঙ্গলবার",
			"বুধবার",
			"বৃহস্পতিবার",
			"শুক্রবার",
			"শনিবার",
		];
		const bdMonths = [
			"জানুয়ারী",
			"ফেব্রুয়ারী",
			"মার্চ",
			"এপ্রিল",
			"মে",
			"জুন",
			"জুলাই",
			"আগস্ট",
			"সেপ্টেম্বর",
			"অক্টোবর",
			"নভেম্বর",
			"ডিসেম্বর",
		];
		const dayName = bdDays[date.getDay()];
		const day = date.getDate();
		const month = bdMonths[date.getMonth()];
		const year = date.getFullYear();

		return `${dayName}, ${engToBdNum(day)} ${month}, ${engToBdNum(year)}`;
	};

	const speakTime = () => {
		const h = currentTime.getHours();
		const m = currentTime.getMinutes();

		let hours12 = h % 12;
		hours12 = hours12 ? hours12 : 12;

		const getBanglaPeriod = (hours: number) => {
			if (hours >= 4 && hours < 12) return "সকাল";
			if (hours >= 12 && hours < 15) return "দুপুর";
			if (hours >= 15 && hours < 18) return "বিকাল";
			if (hours >= 18 && hours < 20) return "সন্ধ্যা";
			return "রাত";
		};

		const period = getBanglaPeriod(h);
		const bdHour = engToBdNum(hours12);
		const bdMinute = engToBdNum(m);

		let speechText = `এখন ${period} ${bdHour} টা`;
		if (m > 0) {
			speechText += ` বেজে ${bdMinute} মিনিট`;
		}

		Speech.speak(speechText, {
			language: "bn-BD",
			pitch: 1.0,
			rate: 0.9,
		});
	};

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.content}>
				<View style={styles.card}>
					<Image
						source={require("@/assets/images/clock.png")}
						style={styles.clockIcon}
						contentFit="contain"
					/>

					<Text style={styles.titleText}>বর্তমান সময়</Text>

					<Text style={styles.timeText}>
						{formatDisplayTime(currentTime)}
					</Text>

					<Text style={styles.dateText}>
						{formatDisplayDate(currentTime)}
					</Text>

					<TouchableOpacity style={styles.button} onPress={speakTime}>
						<Ionicons
							name="volume-medium-outline"
							size={24}
							color="white"
						/>
						<Text style={styles.buttonText}>সময় শুনুন</Text>
					</TouchableOpacity>
				</View>
			</View>
			<Text style={styles.footerText}>© ২০২৬ KAWSER AHMED RONI.</Text>
		</SafeAreaView>
	);
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#F5F5F0",
	},
	content: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingHorizontal: 24,
	},
	card: {
		backgroundColor: "#FFFFFF",
		borderRadius: 32,
		width: "100%",
		maxWidth: 400,
		paddingVertical: 50,
		paddingHorizontal: 24,
		alignItems: "center",
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 10,
		},
		shadowOpacity: 0.08,
		shadowRadius: 20,
		elevation: 10,
	},
	clockIcon: {
		width: 64,
		height: 64,
		marginBottom: 30,
	},
	titleText: {
		fontSize: 16,
		color: "#D9534F",
		fontWeight: "700",
		letterSpacing: 1,
		marginBottom: 16,
	},
	timeText: {
		fontSize: width > 350 ? 56 : 48,
		fontWeight: "bold",
		color: "#1A1A1A",
		marginBottom: 16,
		letterSpacing: -1,
	},
	dateText: {
		fontSize: 16,
		color: "#D9534F",
		marginBottom: 40,
		opacity: 0.8,
	},
	button: {
		backgroundColor: "#E65166",
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		paddingVertical: 18,
		paddingHorizontal: 32,
		borderRadius: 30,
		width: "100%",
		shadowColor: "#E65166",
		shadowOffset: {
			width: 0,
			height: 8,
		},
		shadowOpacity: 0.3,
		shadowRadius: 12,
		elevation: 8,
	},
	buttonText: {
		color: "white",
		fontSize: 20,
		fontWeight: "700",
		marginLeft: 10,
	},
	footerText: {
		textAlign: "center",
		color: "#A0A0A0",
		fontSize: 12,
		marginBottom: 24,
		letterSpacing: 1,
		fontWeight: "500",
	},
});
