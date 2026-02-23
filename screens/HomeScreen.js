import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, FlatList, TouchableOpacity, Linking, ScrollView } from "react-native";
import { globalStyle1 } from "../styles/globalStyle1";

export const skills = [
    {
        name: "React.js",
        emoji: "⚛️",
        info: "Modern frontend development with hooks, reusable components, context API, routing, and state management."
    },
    {
        name: "Next.js",
        emoji: "▲",
        info: "Building SEO-friendly production apps with SSR, SSG, App Router, API Routes, and server-side rendering."
    },
    {
        name: "React Native",
        emoji: "📱",
        info: "Cross-platform mobile app development using Expo, native navigation, and clean UI layouts."
    },
    {
        name: "Expo",
        emoji: "🚀",
        info: "Experience with Expo SDK, vector icons, device APIs, updates, push notifications, and app builds."
    },
    {
        name: "Framer Motion",
        emoji: "🎞️",
        info: "Smooth UI animations, transitions, scroll effects, variants, and interactive animations for web."
    },
    {
        name: "HTML",
        emoji: "📄",
        info: "Clean semantic structure, SEO-friendly markup, and component-based layout building."
    },
    {
        name: "CSS",
        emoji: "🎨",
        info: "Responsive layouts, animations, flexbox, grid, custom themes, and modern styling techniques."
    },
    {
        name: "Bootstrap",
        emoji: "🅱️",
        info: "Quick responsive UI building, grid system, components, utilities, and theme customization."
    },
    {
        name: "Tailwind CSS",
        emoji: "🌈",
        info: "Utility-first styling, clean UI, responsive layouts, and rapid component-based development."
    },
    {
        name: "JavaScript (ES6+)",
        emoji: "💛",
        info: "Promises, async/await, OOP, modules, DOM, and modern JS best practices."
    },
    {
        name: "Node.js",
        emoji: "💚",
        info: "Backend development, file handling, real-time systems, server optimization, and API integration."
    },
    {
        name: "Express.js",
        emoji: "🚂",
        info: "REST APIs, authentication, middleware, error handling, and scalable backend structure."
    },
    {
        name: "NestJS",
        emoji: "🦁",
        info: "Modular backend, controllers, services, DTOs, guards, and enterprise-level architecture."
    },
    {
        name: "MongoDB",
        emoji: "🍃",
        info: "Database schema design, aggregation, indexing, Mongoose models, and optimized queries."
    },
    {
        name: "Git & GitHub",
        emoji: "📦",
        info: "Branching, pull requests, resolving conflicts, version control, and team collaboration."
    },
    {
        name: "REST APIs",
        emoji: "🔌",
        info: "Building secure, scalable APIs with validation, authentication, and clean architecture."
    },
    {
        name: "UI/UX Design (Basic)",
        emoji: "✨",
        info: "Designing clean, modern layouts with good spacing, colors, and user-friendly experiences."
    }
];

const experiences = [
    {
        title: "Junior MERN Stack Developer",
        company: "Creasoft Software House",
        location: "Lahore",
        date: "2025 — Present",
        icon: "💼",
        points: [
            "Building full-stack features using Next.js, React.js, Express.js, and MongoDB",
            "Collaborating with senior developers on scalable microservices architecture",
            "Developing responsive dashboards and REST API integrations",
            "Optimizing performance achieving 40% faster load times"
        ]
    },
    {
        title: "Full Stack Developer",
        company: "Freelance & Client Projects",
        location: "Remote",
        date: "2025 — Present",
        icon: "🚀",
        points: [
            "6 months production experience with live client projects",
            "Developed full-stack solutions using MERN stack",
            "Built custom admin dashboards with real-time updates",
            "Implementing NestJS for enterprise-level backend architecture"
        ]
    }
];

const projects = [
    {
        name: "Adam Palace",
        icon: "🏰",
        tech: "Next.js · Express.js · Tailwind CSS",
        description: "Production-ready marriage hall website with gallery, booking system, events section, and smooth animations. Optimized for SEO and mobile responsiveness.",
        link: "https://www.adam-palace.com",
        linkText: "View Live Site"
    },
    {
        name: "Sanitary E-Commerce",
        icon: "🛍️",
        tech: "Next.js · NestJS · MongoDB",
        description: "Enterprise-scale e-commerce platform with product management, admin dashboard, JWT auth, and modular NestJS backend architecture.",
        link: "#",
        linkText: "In Development"
    }
];

const stats = [
    { value: "6+", label: "Months Exp" },
    { value: "2", label: "Live Projects" },
    { value: "9", label: "Technologies" },
];

export default function HomeScreen({ navigation }) {
    const handleSkillPress = (skill) => {
        navigation.navigate("SkillDetails", { skill });
    };

    const openLink = (url) => {
        if (url !== "#") {
            Linking.openURL(url);
        }
    };

    return (
        <SafeAreaView style={globalStyle1.main}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ marginTop: 30 }} />
                <View style={globalStyle1.headerContainer}>
                    <Text style={globalStyle1.headerEyebrow}>Portfolio · 2026</Text>
                    <Text style={globalStyle1.headerName}>
                        Muhammad{"\n"}
                        <Text style={globalStyle1.headerNameBold}>Arham Shafi</Text>
                    </Text>
                    <Text style={globalStyle1.headerTitle}>Full Stack Developer</Text>

                    <View style={globalStyle1.contactGrid}>
                        <TouchableOpacity style={globalStyle1.contactChip}>
                            <Text style={globalStyle1.contactIcon}>📧</Text>
                            <Text style={globalStyle1.contactText}>arhamshafib@gmail.com</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={globalStyle1.contactChip}>
                            <Text style={globalStyle1.contactIcon}>📱</Text>
                            <Text style={globalStyle1.contactText}>+92 322 6423043</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={globalStyle1.contactChip} >
                            <Text style={globalStyle1.contactIcon}>📍</Text>
                            <Text style={globalStyle1.contactText}>Lahore, PK</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={globalStyle1.contactChip} onPress={() => openLink("https://github.com/arhamshafi")}>
                            <Text style={globalStyle1.contactIcon}>🐙</Text>
                            <Text style={globalStyle1.contactText}>GitHub</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={globalStyle1.summaryText}>
                        Junior Full Stack Developer with 6 months hands-on experience building modern web applications. Passionate about creating scalable solutions with Next.js, React, and exploring deep backend architecture with NestJS.
                    </Text>
                </View>

                <View style={globalStyle1.statsStrip}>
                    {stats.map((stat, i) => (
                        <React.Fragment key={i}>
                            <View style={globalStyle1.statItem}>
                                <Text style={globalStyle1.statValue}>{stat.value}</Text>
                                <Text style={globalStyle1.statLabel}>{stat.label}</Text>
                            </View>
                            {i < stats.length - 1 && <View style={globalStyle1.statDivider} />}
                        </React.Fragment>
                    ))}
                </View>

                <View style={globalStyle1.sectionTitle}>
                    <Text style={globalStyle1.sectionTitleEmoji}>🛠</Text>
                    <Text style={globalStyle1.sectionTitleText}>Technical Skills</Text>
                    <View style={globalStyle1.sectionTitleLine} />
                </View>

                <View style={globalStyle1.skillsContainer}>
                    <FlatList
                        data={skills}
                        keyExtractor={(item) => item.name}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 4 }}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={globalStyle1.skillCard}
                                onPress={() => handleSkillPress(item)}
                                activeOpacity={0.7}
                            >
                                <Text style={globalStyle1.skillEmoji}>{item.emoji}</Text>
                                <Text style={globalStyle1.skillText}>{item.name}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>

                <View style={globalStyle1.sectionTitle}>
                    <Text style={globalStyle1.sectionTitleEmoji}>💼</Text>
                    <Text style={globalStyle1.sectionTitleText}>Work Experience</Text>
                    <View style={globalStyle1.sectionTitleLine} />
                </View>

                {experiences.map((exp, index) => (
                    <View key={index} style={globalStyle1.experienceCard}>
                        <View style={globalStyle1.expHeader}>
                            <View style={globalStyle1.expIconWrapper}>
                                <Text style={globalStyle1.expIcon}>{exp.icon}</Text>
                            </View>
                            <View style={globalStyle1.expTitleContainer}>
                                <Text style={globalStyle1.expTitle}>{exp.title}</Text>
                                <Text style={globalStyle1.expCompany}>{exp.company}</Text>
                            </View>
                        </View>
                        <Text style={globalStyle1.expDate}>{exp.date} · {exp.location}</Text>
                        {exp.points.map((point, idx) => (
                            <Text key={idx} style={globalStyle1.expBullet}>{point}</Text>
                        ))}
                    </View>
                ))}

                {/* ── PROJECTS ───────────────────────────────────────────── */}
                <View style={globalStyle1.sectionTitle}>
                    <Text style={globalStyle1.sectionTitleEmoji}>🏗</Text>
                    <Text style={globalStyle1.sectionTitleText}>Featured Projects</Text>
                    <View style={globalStyle1.sectionTitleLine} />
                </View>

                {projects.map((project, index) => (
                    <View key={index} style={globalStyle1.projectCard}>
                        <View style={globalStyle1.projectHeader}>
                            <View style={globalStyle1.projectIconWrapper}>
                                <Text style={globalStyle1.projectIcon}>{project.icon}</Text>
                            </View>
                            <Text style={globalStyle1.projectTitle}>{project.name}</Text>
                        </View>
                        <Text style={globalStyle1.projectTech}>{project.tech}</Text>
                        <Text style={globalStyle1.projectDescription}>{project.description}</Text>
                        <TouchableOpacity
                            style={globalStyle1.linkButton}
                            onPress={() => openLink(project.link)}
                            disabled={project.link === "#"}
                        >
                            <Text>🔗</Text>
                            <Text style={globalStyle1.projectLink}>{project.linkText}</Text>
                        </TouchableOpacity>
                    </View>
                ))}

                {/* ── EDUCATION ──────────────────────────────────────────── */}
                <View style={globalStyle1.sectionTitle}>
                    <Text style={globalStyle1.sectionTitleEmoji}>📖</Text>
                    <Text style={globalStyle1.sectionTitleText}>Education</Text>
                    <View style={globalStyle1.sectionTitleLine} />
                </View>

                <View style={globalStyle1.educationCard}>
                    <View style={globalStyle1.eduHeader}>
                        <View style={globalStyle1.eduIconWrapper}>
                            <Text style={globalStyle1.eduIcon}>🎓</Text>
                        </View>
                        <Text style={globalStyle1.eduTitle}>Intermediate (FA)</Text>
                    </View>
                    <Text style={globalStyle1.eduSubText}>Pakistan · Completed</Text>
                    <View style={[globalStyle1.infoRow, globalStyle1.infoRowLast]}>
                        <Text style={globalStyle1.infoIcon}>📚</Text>
                        <Text style={globalStyle1.infoText}>Full Stack Development Course (Currently enrolled)</Text>
                    </View>
                </View>

                {/* ── ABOUT ME ───────────────────────────────────────────── */}
                <View style={globalStyle1.sectionTitle}>
                    <Text style={globalStyle1.sectionTitleEmoji}>🌐</Text>
                    <Text style={globalStyle1.sectionTitleText}>About Me</Text>
                    <View style={globalStyle1.sectionTitleLine} />
                </View>

                <View style={globalStyle1.infoCard}>
                    <View style={globalStyle1.infoRow}>
                        <Text style={globalStyle1.infoIcon}>🗣️</Text>
                        <Text style={globalStyle1.infoText}>English (Intermediate) · Urdu (Native)</Text>
                    </View>
                    <View style={globalStyle1.infoRow}>
                        <Text style={globalStyle1.infoIcon}>🎯</Text>
                        <Text style={globalStyle1.infoText}>Full Stack Development, AI Integration, Real-time Systems</Text>
                    </View>
                    <View style={globalStyle1.infoRow}>
                        <Text style={globalStyle1.infoIcon}>📚</Text>
                        <Text style={globalStyle1.infoText}>Currently Learning: NestJS Deep Architecture, Socket.io</Text>
                    </View>
                    <View style={[globalStyle1.infoRow, globalStyle1.infoRowLast]}>
                        <Text style={globalStyle1.infoIcon}>⚡</Text>
                        <Text style={globalStyle1.infoText}>Available for freelance opportunities</Text>
                    </View>
                </View>

                <View style={{ height: 50 }} />
            </ScrollView>
        </SafeAreaView>
    );
}