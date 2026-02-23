import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, FlatList, TouchableOpacity, Linking, ScrollView } from "react-native";
import { globalStyle1 } from "../styles/globalStyle1";

export const skills = [
    {
        name: "React.js",
        emoji: "⚛️",
        category: "Frontend",
        since: "2024",
        level: 85,
        levelLabel: "Advanced",
        info: "Modern frontend development with hooks, reusable components, context API, routing, and state management.",
        tags: ["Hooks", "Context API", "Redux", "Component Design", "SPA"],
        highlights: [
            "Reusable component libraries with custom hooks",
            "State management via Context API & Redux Toolkit",
            "Performance optimization with useMemo, useCallback",
            "React Query for server-state management",
        ],
    },
    {
        name: "Next.js",
        emoji: "▲",
        category: "Frontend / Fullstack",
        since: "2024",
        level: 80,
        levelLabel: "Advanced",
        info: "Building SEO-friendly production apps with SSR, SSG, App Router, API Routes, and server-side rendering.",
        tags: ["SSR", "SSG", "ISR", "App Router", "SEO", "API Routes"],
        highlights: [
            "Built Adam Palace — a production SSR website",
            "SEO optimization with metadata, sitemaps, open graph",
            "App Router architecture with server & client components",
            "Image optimization and edge caching strategies",
        ],
    },
    {
        name: "React Native",
        emoji: "📱",
        category: "Mobile",
        since: "2025",
        level: 70,
        levelLabel: "Proficient",
        info: "Cross-platform mobile app development using Expo, native navigation, and clean UI layouts.",
        tags: ["Expo", "Navigation", "FlatList", "SafeAreaView", "Mobile UI"],
        highlights: [
            "Built cross-platform apps with Expo managed workflow",
            "Native navigation with React Navigation stack & tabs",
            "Custom UI components with StyleSheet",
            "Device API access via Expo SDK",
        ],
    },
    {
        name: "Expo",
        emoji: "🚀",
        category: "Mobile / Tools",
        since: "2025",
        level: 68,
        levelLabel: "Proficient",
        info: "Experience with Expo SDK, vector icons, device APIs, updates, push notifications, and app builds.",
        tags: ["SDK", "Vector Icons", "Push Notifications", "OTA Updates", "EAS Build"],
        highlights: [
            "Managed workflow with Expo Go for fast development",
            "Expo Vector Icons and custom font loading",
            "Push notifications with Expo Notifications API",
            "OTA updates and EAS build configuration",
        ],
    },
    {
        name: "Framer Motion",
        emoji: "🎞️",
        category: "Animation",
        since: "2024",
        level: 72,
        levelLabel: "Proficient",
        info: "Smooth UI animations, transitions, scroll effects, variants, and interactive animations for web.",
        tags: ["Variants", "Transitions", "Scroll Effects", "Gestures", "Layout Anim"],
        highlights: [
            "Page transitions and staggered list animations",
            "Scroll-triggered reveal animations",
            "Interactive hover and tap gesture effects",
            "Shared layout animations between routes",
        ],
    },
    {
        name: "HTML",
        emoji: "📄",
        category: "Frontend",
        since: "2023",
        level: 92,
        levelLabel: "Expert",
        info: "Clean semantic structure, SEO-friendly markup, and component-based layout building.",
        tags: ["Semantic HTML", "SEO Markup", "Forms", "Accessibility", "Meta Tags"],
        highlights: [
            "Semantic HTML5 for accessibility and SEO",
            "Well-structured forms with validation attributes",
            "Open Graph and meta tags for social sharing",
            "Clean, readable markup in all projects",
        ],
    },
    {
        name: "CSS",
        emoji: "🎨",
        category: "Frontend",
        since: "2023",
        level: 88,
        levelLabel: "Advanced",
        info: "Responsive layouts, animations, flexbox, grid, custom themes, and modern styling techniques.",
        tags: ["Flexbox", "Grid", "Animations", "Variables", "Responsive"],
        highlights: [
            "Complex responsive layouts with grid and flexbox",
            "CSS animations and keyframe transitions",
            "Custom properties (CSS variables) for theming",
            "Mobile-first responsive design approach",
        ],
    },
    {
        name: "Bootstrap",
        emoji: "🅱️",
        category: "Frontend",
        since: "2023",
        level: 78,
        levelLabel: "Proficient",
        info: "Quick responsive UI building, grid system, components, utilities, and theme customization.",
        tags: ["Grid System", "Components", "Utilities", "Themes", "Responsive"],
        highlights: [
            "Rapid UI prototyping with Bootstrap components",
            "Grid system for complex responsive layouts",
            "Custom theme overrides with SASS variables",
            "Utility classes for spacing and typography",
        ],
    },
    {
        name: "Tailwind CSS",
        emoji: "🌈",
        category: "Styling",
        since: "2024",
        level: 90,
        levelLabel: "Expert",
        info: "Utility-first styling, clean UI, responsive layouts, and rapid component-based development.",
        tags: ["Responsive", "Dark Mode", "Custom Config", "Animations", "JIT"],
        highlights: [
            "Full design systems without writing custom CSS",
            "Dark mode implementation with class strategy",
            "Custom Tailwind config for brand design systems",
            "JIT mode for optimized production builds",
        ],
    },
    {
        name: "JavaScript (ES6+)",
        emoji: "💛",
        category: "Language",
        since: "2023",
        level: 83,
        levelLabel: "Advanced",
        info: "Promises, async/await, OOP, modules, DOM, and modern JS best practices.",
        tags: ["ES6+", "Async/Await", "Closures", "Promises", "DOM API"],
        highlights: [
            "Deep understanding of async patterns and event loop",
            "Functional programming — map, filter, reduce",
            "Closures, prototypal inheritance, scope chain",
            "Modern ES6+ features in every project",
        ],
    },
    {
        name: "Node.js",
        emoji: "💚",
        category: "Backend",
        since: "2024",
        level: 75,
        levelLabel: "Proficient",
        info: "Backend development, file handling, real-time systems, server optimization, and API integration.",
        tags: ["File System", "Streams", "NPM", "Event Emitters", "Servers"],
        highlights: [
            "Built HTTP servers without any framework",
            "File system operations and stream handling",
            "Understanding Node's non-blocking I/O model",
            "Custom npm scripts and module management",
        ],
    },
    {
        name: "Express.js",
        emoji: "🚂",
        category: "Backend",
        since: "2024",
        level: 78,
        levelLabel: "Proficient",
        info: "REST APIs, authentication, middleware, error handling, and scalable backend structure.",
        tags: ["REST APIs", "JWT", "Middleware", "MVC", "CORS"],
        highlights: [
            "Built REST APIs consumed by React frontends",
            "JWT-based authentication & refresh token flow",
            "Custom middleware for logging, error handling",
            "MVC pattern with clean controller separation",
        ],
    },
    {
        name: "NestJS",
        emoji: "🦁",
        category: "Backend",
        since: "2025",
        level: 65,
        levelLabel: "Intermediate",
        info: "Modular backend, controllers, services, DTOs, guards, and enterprise-level architecture.",
        tags: ["Modules", "Guards", "Interceptors", "DTOs", "Pipes"],
        highlights: [
            "Modular architecture with feature-based module structure",
            "JWT authentication with Guards and Decorators",
            "Custom interceptors for response transformation",
            "Building enterprise e-commerce backend",
        ],
    },
    {
        name: "MongoDB",
        emoji: "🍃",
        category: "Database",
        since: "2024",
        level: 72,
        levelLabel: "Proficient",
        info: "Database schema design, aggregation, indexing, Mongoose models, and optimized queries.",
        tags: ["Mongoose", "Aggregation", "Indexing", "Schemas", "Relations"],
        highlights: [
            "Mongoose schema design with validation & virtuals",
            "Aggregation pipelines for complex data queries",
            "Database indexing for query performance",
            "Handling references vs embedded documents patterns",
        ],
    },
    {
        name: "Git & GitHub",
        emoji: "📦",
        category: "DevOps / Tools",
        since: "2023",
        level: 78,
        levelLabel: "Proficient",
        info: "Branching, pull requests, resolving conflicts, version control, and team collaboration.",
        tags: ["Branching", "PRs", "Rebasing", "CI/CD", "Collaboration"],
        highlights: [
            "Feature branch workflow with clean commit history",
            "Pull request reviews and code collaboration",
            "Git rebase for clean, linear history",
            "GitHub Actions for basic CI/CD pipelines",
        ],
    },
    {
        name: "REST APIs",
        emoji: "🔌",
        category: "Backend",
        since: "2024",
        level: 80,
        levelLabel: "Advanced",
        info: "Building secure, scalable APIs with validation, authentication, and clean architecture.",
        tags: ["HTTP Methods", "Auth", "Validation", "Status Codes", "JSON"],
        highlights: [
            "RESTful endpoint design with proper HTTP methods",
            "Request validation and sanitization",
            "Token-based authentication (JWT)",
            "API documentation with structured responses",
        ],
    },
    {
        name: "UI/UX Design (Basic)",
        emoji: "✨",
        category: "Design",
        since: "2024",
        level: 60,
        levelLabel: "Intermediate",
        info: "Designing clean, modern layouts with good spacing, colors, and user-friendly experiences.",
        tags: ["Layout", "Spacing", "Color Theory", "Typography", "User Flow"],
        highlights: [
            "Clean layout design with consistent spacing",
            "Color palette selection for modern UIs",
            "Typography pairing for readability",
            "User-friendly navigation and flow design",
        ],
    },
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