import React, { useEffect, useRef } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyle1 } from "../styles/globalStyle1";

// ─── ANIMATED LEVEL BAR ───────────────────────────────────────────────────────
function LevelBar({ level }) {
    const anim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(anim, {
            toValue: level,
            duration: 900,
            delay: 300,
            useNativeDriver: false,
        }).start();
    }, []);

    const barWidth = anim.interpolate({
        inputRange: [0, 100],
        outputRange: ["0%", "100%"],
    });

    return (
        <View style={globalStyle1.sdBarTrack}>
            <Animated.View style={[globalStyle1.sdBarFill, { width: barWidth }]} />
        </View>
    );
}

export default function SkillDetails({ route, navigation }) {
    const { skill } = route.params;
    const meta = skill;

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
        ]).start();
    }, []);
    

    return (
        <SafeAreaView style={globalStyle1.detailContainer}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={globalStyle1.sdScroll}>

                <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

                    <View style={globalStyle1.sdHeroBlock}>
                        <View style={globalStyle1.sdEmojiRing}>
                            <Text style={globalStyle1.detailEmoji}>{skill.emoji}</Text>
                        </View>

                        <View style={globalStyle1.projectTech}>
                            <Text style={globalStyle1.sdCategoryText}>{meta.category}</Text>
                        </View>

                        <Text style={globalStyle1.sdHeroName}>{skill.name}</Text>
                        <Text style={globalStyle1.sdSince}>Using since {meta.since}</Text>
                    </View>

                    <View style={globalStyle1.experienceCard}>
                        <View style={globalStyle1.sdCardHeader}>
                            <Text style={globalStyle1.sectionTitleText}>Proficiency</Text>
                            <Text style={globalStyle1.expDate}>{meta.levelLabel}</Text>
                        </View>
                        <View style={globalStyle1.sdLevelRow}>
                            <LevelBar level={meta.level} />
                            <Text style={globalStyle1.sdPercent}>{meta.level}%</Text>
                        </View>
                    </View>

                    <View style={globalStyle1.experienceCard}>
                        <Text style={globalStyle1.sectionTitleText}>About</Text>
                        <Text style={[globalStyle1.infoText, globalStyle1.mt10]}>
                            {meta.info}
                        </Text>
                    </View>

                    <View style={globalStyle1.experienceCard}>
                        <Text style={globalStyle1.sectionTitleText}>Topics Covered</Text>
                        <View style={globalStyle1.sdTagsWrap}>
                            {meta.tags.map((tag, i) => (
                                <View key={i} style={globalStyle1.contactChip}>
                                    <Text style={globalStyle1.contactText}>{tag}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    <View style={globalStyle1.experienceCard}>
                        <Text style={globalStyle1.sectionTitleText}>Key Highlights</Text>
                        {meta.highlights.map((item, i) => (
                            <View key={i} style={globalStyle1.sdHighlightRow}>
                                <View style={globalStyle1.sdHighlightDot} />
                                <Text style={globalStyle1.expBullet}>{item}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={globalStyle1.summaryText}>
                        <Text style={globalStyle1.expCompany}>
                            🔥  Actively used in production projects
                        </Text>
                    </View>

                </Animated.View>

                <View style={{ height: 50 }} />
            </ScrollView>
        </SafeAreaView>
    );
}