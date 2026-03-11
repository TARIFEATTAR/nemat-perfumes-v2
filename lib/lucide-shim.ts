// lib/lucide-shim.ts
// Phosphor icons re-exported under their Lucide-equivalent names.
// Aliased as 'lucide-react' via next.config.ts so shadcn components
// automatically get Phosphor Thin without any per-file edits.
export {
    // Navigation
    CaretDown as ChevronDown,
    CaretUp as ChevronUp,
    CaretLeft as ChevronLeft,
    CaretRight as ChevronRight,
    CaretUpDown as ChevronsUpDown,

    // Search / Discovery
    MagnifyingGlass as Search,
    List as Menu,
    DotsThree as MoreHorizontal,
    DotsThreeVertical as MoreVertical,
    Funnel as Filter,

    // Status / Feedback
    WarningCircle as AlertCircle,
    Warning as AlertTriangle,
    Info,
    CheckCircle,
    XCircle,
    Check,
    X,
    Plus,
    Minus,
    CircleNotch as Loader2,     // spinner — animate-spin className

    // Visibility
    Eye,
    EyeSlash as EyeOff,

    // Actions
    ArrowClockwise as RefreshCw,
    ArrowSquareOut as ExternalLink,
    ShareNetwork as Share2,
    PencilSimple as Edit,
    Trash as Trash2,
    Copy,
    Link,

    // Commerce
    Heart,
    Star,
    ShoppingCartSimple as ShoppingCart,
    Tag,
    Package,

    // User / Auth
    User,
    Users,
    SignOut as LogOut,
    SignIn as LogIn,
    Lock,
    LockOpen as Unlock,
    Bell,

    // Media / Content
    Camera,
    Image,
    Upload,
    Download,
    Envelope as Mail,
    Phone,
    Globe,
    MapPin as Map,

    // Settings / Utility
    GearSix as Settings,
    House as Home,
    Calendar,
    Clock,

    // Brand / Decorative (Nemat-specific)
    Sparkle as Sparkles,
    Lightning as Zap,
    MagicWand as Wand2,
    Flask,
    Drop,
    Plant,
    Certificate,
    ArrowRight,
    ArrowLeft,
    ArrowUp,
    ArrowDown,
} from '@phosphor-icons/react';
