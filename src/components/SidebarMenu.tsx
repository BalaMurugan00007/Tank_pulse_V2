import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Animated,
    Dimensions,
    TouchableWithoutFeedback,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE, SHADOWS } from '../constants/theme';
import {
    User,
    Settings,
    History,
    CreditCard,
    HelpCircle,
    LogOut,
    ChevronRight,
    X,
    Star,
    Shield,
    Activity,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.78;

interface SidebarMenuProps {
    visible: boolean;
    onClose: () => void;
}

const SidebarMenu = ({ visible, onClose }: SidebarMenuProps) => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const { user, logout } = useAuthStore();
    const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
    const backdropAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 320,
                    useNativeDriver: true,
                }),
                Animated.timing(backdropAnim, {
                    toValue: 1,
                    duration: 320,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: -DRAWER_WIDTH,
                    duration: 260,
                    useNativeDriver: true,
                }),
                Animated.timing(backdropAnim, {
                    toValue: 0,
                    duration: 260,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    const handleLogout = () => {
        onClose();
        logout();
    };

    const handleNavigation = (screen: string) => {
        onClose();
        if (navigation) {
            navigation.navigate(screen);
        }
    };

    if (!visible) return null;

    const menuItems = [
        { icon: Settings, label: 'Account Settings', screen: 'Settings', color: PALETTE.primary },
        { icon: History, label: 'Service History', screen: 'History', color: PALETTE.secondary },
        { icon: CreditCard, label: 'Payment Methods', screen: 'PaymentMethods', color: PALETTE.success },
        { icon: Star, label: 'Subscription Plans', screen: 'Subscription', color: PALETTE.warning },
        { icon: Activity, label: 'Analysis', screen: 'Analysis', color: PALETTE.primary },
        { icon: HelpCircle, label: 'Help & Support', screen: 'HelpSupport', color: PALETTE.accent },
    ];

    return (
        <Modal
            transparent
            visible={visible}
            animationType="none"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                {/* Backdrop */}
                <TouchableWithoutFeedback onPress={onClose}>
                    <Animated.View style={[styles.backdrop, { opacity: backdropAnim }]} />
                </TouchableWithoutFeedback>

                {/* Drawer */}
                <Animated.View
                    style={[
                        styles.drawer,
                        {
                            backgroundColor: PALETTE.darkSurface,
                            transform: [{ translateX: slideAnim }]
                        }
                    ]}
                >
                    {/* Header */}
                    <View style={[styles.profileHeader, { borderBottomColor: colors.border }]}>
                        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                            <X size={22} color={colors.textSecondary} />
                        </TouchableOpacity>

                        {/* Avatar */}
                        <TouchableOpacity
                            style={styles.avatarContainer}
                            onPress={() => handleNavigation('Profile')}
                            activeOpacity={0.8}
                        >
                            <View style={[styles.avatarRing, { borderColor: PALETTE.primary }]}>
                                <View style={[styles.avatar, { backgroundColor: PALETTE.primary }]}>
                                    <Text style={styles.avatarText}>
                                        {user?.firstName ? user.firstName[0].toUpperCase() : 'U'}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.userInfo}>
                                <Text style={[styles.userName, { color: colors.text }]}>
                                    {user?.firstName || 'User'} {user?.lastName || ''}
                                </Text>
                                <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
                                    {user?.email || 'user@tankpulse.io'}
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.viewProfileBtn, { backgroundColor: `${PALETTE.primary}15` }]}
                            onPress={() => handleNavigation('Profile')}
                        >
                            <Text style={[styles.viewProfileText, { color: PALETTE.primary }]}>View Profile</Text>
                            <ChevronRight size={14} color={PALETTE.primary} />
                        </TouchableOpacity>
                    </View>

                    {/* Menu Items */}
                    <View style={styles.menuItems}>
                        {menuItems.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.menuItem}
                                onPress={() => handleNavigation(item.screen)}
                                activeOpacity={0.6}
                            >
                                <View style={styles.menuItemLeft}>
                                    <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
                                        <item.icon size={18} color={item.color} />
                                    </View>
                                    <Text style={[styles.menuText, { color: colors.text }]}>{item.label}</Text>
                                </View>
                                <ChevronRight size={16} color={colors.textTertiary} />
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Footer */}
                    <View style={[styles.footer, { borderTopColor: colors.border }]}>
                        {/* Pro Badge */}
                        <TouchableOpacity
                            style={[styles.proBanner, { backgroundColor: `${PALETTE.primary}10`, borderColor: `${PALETTE.primary}30` }]}
                            onPress={() => handleNavigation('Subscription')}
                        >
                            <Shield size={18} color={PALETTE.primary} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={[styles.proTitle, { color: PALETTE.primary }]}>Upgrade to Pro</Text>
                                <Text style={[styles.proDesc, { color: colors.textTertiary }]}>AI insights & priority support</Text>
                            </View>
                            <ChevronRight size={16} color={PALETTE.primary} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                            <LogOut size={20} color={PALETTE.error} />
                            <Text style={[styles.logoutText, { color: PALETTE.error }]}>Log Out</Text>
                        </TouchableOpacity>
                        <Text style={[styles.versionText, { color: colors.textTertiary }]}>v1.0.2 • TankPulse</Text>
                    </View>

                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        flexDirection: 'row',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    drawer: {
        width: DRAWER_WIDTH,
        height: '100%',
        paddingTop: SPACING.xxl + SPACING.s,
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        ...SHADOWS.card,
    },
    closeBtn: {
        position: 'absolute',
        top: 0,
        right: SPACING.m,
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileHeader: {
        paddingHorizontal: SPACING.l,
        paddingBottom: SPACING.l,
        borderBottomWidth: 1,
    },
    avatarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACING.l,
        marginBottom: SPACING.m,
    },
    avatarRing: {
        width: 56,
        height: 56,
        borderRadius: 28,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#000',
        fontSize: FONT_SIZE.xl,
        fontWeight: '800',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: FONT_SIZE.l,
        fontWeight: '700',
        marginBottom: 2,
    },
    userEmail: {
        fontSize: FONT_SIZE.s,
    },
    viewProfileBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: BORDER_RADIUS.m,
        gap: 4,
    },
    viewProfileText: {
        fontSize: FONT_SIZE.s,
        fontWeight: '700',
    },
    // Menu
    menuItems: {
        flex: 1,
        paddingHorizontal: SPACING.m,
        paddingTop: SPACING.m,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: SPACING.s,
        marginBottom: 2,
        borderRadius: BORDER_RADIUS.m,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.m,
    },
    menuIcon: {
        width: 38,
        height: 38,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuText: {
        fontSize: FONT_SIZE.m,
        fontWeight: '600',
    },
    // Footer
    footer: {
        padding: SPACING.l,
        borderTopWidth: 1,
    },
    proBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        borderWidth: 1,
        marginBottom: SPACING.m,
    },
    proTitle: {
        fontSize: FONT_SIZE.s,
        fontWeight: '700',
    },
    proDesc: {
        fontSize: FONT_SIZE.xs,
        marginTop: 1,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.m,
        marginBottom: SPACING.m,
        paddingVertical: 6,
    },
    logoutText: {
        fontSize: FONT_SIZE.m,
        fontWeight: '600',
    },
    versionText: {
        fontSize: FONT_SIZE.xs,
        textAlign: 'center',
    },
});

export default SidebarMenu;
