import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  User, 
  BookOpen, 
  Trash2, 
  Edit,
  Plus, 
  Send, 
  Loader2, 
  CheckCircle2, 
  AlertCircle, 
  FileSpreadsheet, 
  Download, 
  Lock,
  LogOut,
  ChevronLeft,
  Calendar,
  Layers,
  Check,
  Building,
  Mail,
  Users,
  Briefcase,
  Search,
  X,
  Clock,
  Info
} from 'lucide-react';
import { PedagogicalWish } from '../types';

interface PedagogicalWishesProps {
  onBack?: () => void;
  logoUrl: string;
}

const DEPT_LABELS: Record<string, string> = {
  common: "جذع مشترك علوم المادة (SM)",
  math: "قسم الرياضيات",
  physics: "قسم الفيزياء",
  chemistry: "قسم الكيمياء"
};

const MODULES: Record<string, string[]> = {
  common: [
    "بنية المادة - S1 (Structure de la matière)",
    "رياضيات 1 - تحليل وجبر - S1 (Mathématiques 1)",
    "فيزياء 1 - ميكانيك النقطة - S1 (Physique 1)",
    "كيمياء 1 - كيمياء عامة - S1 (Chimie 1)",
    "إعلام آلي 1 - خوارزميات - S1 (Informatique 1)",
    "منهجية العمل والجامعة - S1 (Méthodologie d'étude)",
    "لغة أجنبية 1 - مصطلحات - S1 (Terminologie Scientifique)",
    "كيمياء عضوية 1 - S3 (Chimie Organique 1)",
    "اهتزازات وأمواج - S3 (Vibrations et Ondes)",
    "كهرباء ساكنة ومتحركة - S3 (Électricité et Magnétisme)",
    "ترموديناميك كيميائي - S3 (Thermodynamique Chimique)",
    "كيمياء المحاليل مائية - S3 (Chimie des Solutions)",
    "رياضيات 3 - تحليل وجبر متقدم - S3 (Mathématiques 3)",
    "لغة أجنبية وثقافة علمية - S3"
  ],
  math: [
    "تحليل 1 - L1 S1 (Analyse 1)",
    "جبر 1 - L1 S1 (Algèbre 1)",
    "هندسة مستوية وفضائية - L1 S1",
    "خوارزميات وبنية معطيات 1 - L1 S1",
    "لغة فرنسية / إنجليزية علمية - L1 S1",
    "تحليل 3 - L2 S1 (Analyse 3)",
    "جبر 3 - L2 S1 (Algèbre 3)",
    "طوبولوجيا - L2 S1 (Topologie)",
    "تحليل عددي 1 - L2 S1 (Analyse Numérique 1)",
    "معادلات تفاضلية عادية - L2 S1 (EDO)",
    "تحليل 5 - L3 S1 (Analyse 5)",
    "معادلات تفاضلية للفيزياء - L3 S1",
    "الأمثلة والتحليل المحدب - L3 S1 (Optimisation)",
    "نظرية الاحتمالات - L3 S1 (Probabilités)",
    "برمجة علمية Matlab / Python - L3 S1",
    "فضاءات سوبوليف وتكامل لوبيق - M1 S1",
    "حساب التغيرات والتحليل الدالي - M1 S1",
    "تمذجة رياضية متقدمة - M1 S1"
  ],
  physics: [
    "فيزياء 1 - ميكانيك النقطة - L1 S1",
    "فيزياء 3 - اهتزازات وأمواج - L2 S1",
    "كهرباء ساكنة وكهرباء متحركة - L2 S1 (Électricité 1)",
    "رياضيات للفيزيائيين 1 - L2 S1",
    "ميكانيك الكم 1 - L3 S1 (Mécanique Quantique 1)",
    "ترموديناميك وبصريات فيزيائية - L3 S1",
    "الفيزياء الإحصائية - L3 S1 (Physique Statistique)",
    "إلكترونيك أساسية - L3 S1 (Électronique Fondamentale)",
    "فيزياء نووية أساسية - L3 S1 (Physique Nucléaire)",
    "رنين مغناطيسي وتفاعل إشعاع ومادة - L3 S1",
    "ميكانيك كمي معمق - M1 S1",
    "طرق المحاكاة والنمذجة الفيزيائية - M1 S1",
    "أشعة سينية وحيود مطيافي - M1 S1 (Diffraction RX)"
  ],
  chemistry: [
    // --- L2 S1 modules ---
    "كيمياء غير عضوية / Chimie Minérale (أساسية Fondamentale) - L2 S1",
    "كيمياء عضوية 1 / Chimie Organique 1 (أساسية Fondamentale) - L2 S1",
    "اهتزازات وأمواج وبصريات / Vibrations, Ondes et Optiques (أساسية Fondamentale) - L2 S1",
    "رياضيات تطبيقية / Mathematique appliqué (أساسية Fondamentale) - L2 S1",
    "مخبر كيمياء غير عضوية / TP Chimie Minérale (أخرى Methodologie) - L2 S1",
    "مخبر كيمياء عضوية 1 / TP Chimie Organique 1 (أخرى Methodologie) - L2 S1",
    "طرق عددية / Méthodes Numériques (أخرى Methodologie) - L2 S1",
    "برمجة علمية / Programmation scientifique (أخرى Methodologie) - L2 S1",
    "طرق التحليل والفيزياء الكيميائية 1 / Techniques d’Analyse Physico-Chimique I (أخرى Decouverte) - L2 S1",

    // --- L2 S2 modules ---
    "كيمياء عضوية 2 / Chimie organique 2 (أساسية Fondamentale) - L2 S2",
    "ترموديناميك وحركية تفاعلات / Thermodynamique et cinetique (أساسية Fondamentale) - L2 S2",
    "كيمياء تحليلية / Chimie analytique (أساسية Fondamentale) - L2 S2",
    "كيمياء الكم 1 / Chimie quantique (أساسية Fondamentale) - L2 S2",
    "مخبر كيمياء تحليلية / TP Chimie analytique (أخرى Methodologie) - L2 S2",
    "مخبر ترموديناميك وحركية تفاعلات / TP thermodynamique et cinetique chimique (أخرى Methodologie) - L2 S2",
    "كيمياء لا عضوية / Chimie inorganique (أخرى Methodologie) - L2 S2",
    "برمجة كائنية التوجه 1 / Programmation Orientée Objet 1 (أخرى Methodologie) - L2 S2",
    "طرق التحليل والفيزياء الكيميائية 2 / Technique d’analyse physico chimique II (أخرى Decouverte) - L2 S2",
    "كيمياء البيئة / Chimie de l’environement (أخرى Transversale) - L2 S2",

    // --- L3 S1 modules ---
    "كيمياء عضوية 3 / Chimie Organique III (أساسية Fondamentale) - L3 S1",
    "ترموديناميك المحاليل / Thermodynamique des Solutions (أساسية Fondamentale) - L3 S1",
    "طرق مطيافية الجزيئات / Spectroscopie Moléculaire (أساسية Fondamentale) - L3 S1",
    "كيمياء تحليلية 2 / Chimie Analytique II (أخرى Methodologie) - L3 S1",
    "مخبر اصطناع مركب كيميائي عضوي / TP Synthèse Organique (أخرى Methodologie) - L3 S1",
    "مخبر نمذجة جزيئية / TP Modélisation Moléculaire (أخرى Methodologie) - L3 S1",
    "كيمياء المواد / Chimie des Matériaux (أخرى Decouverte) - L3 S1",

    // --- L3 S2 modules ---
    "علم البلورات / Cristallographie (أساسية Fondamentale) - L3 S2",
    "كيمياء السطوح والامتزاز / Chimie des surfaces (أساسية Fondamentale) - L3 S2",
    "كيمياء الكم 2 / Chimie quantique II (أساسية Fondamentale) - L3 S2",
    "كيمياء كهربائية / Electrochimie (أخرى Methodologie) - L3 S2",
    "مخبر كيمياء كهربائية / TP electrochimie (أخرى Methodologie) - L3 S2",
    "مخبر علم البلورات / TP cristallographie (أخرى Methodologie) - L3 S2",
    "الكيمياء الحيوية العضوية / Chimie bio-organique (أخرى Decouverte) - L3 S2",

    // --- Master Chimie des substances naturelles (MCSN) ---
    "MCSN: طرق تحليلية تفصيلية / Techniques analytiques séparatives (أساسية Fondamentale) - M1 S1",
    "MCSN: كيمياء الأيضات الأولية / Chimie des métabolites primaires (أساسية Fondamentale) - M1 S1",
    "MCSN: كيمياء عضوية معمقة / Chimie organique approfondie (أساسية Fondamentale) - M1 S1",
    "MCSN: تقنيات استخلاص المنتجات الطبيعية / Techniques’extraction des produits naturels (أساسية Fondamentale) - M1 S1",
    "MCSN: مخبر طرق الاصطناع العضوي / TP synthèse organique (أخرى Methodologie) - M1 S1",
    "MCSN: مخبر الكيمياء الاستخلاصية / TP chimie extractive (أخرى Methodologie) - M1 S1",
    "MCSN: ذكاء اصطناعي وتعلم آلي 1 / Intelligence artificielle et ML 1 (أخرى Methodologie) - M1 S1",
    "MCSN: كيمياء خضراء / Chimie verte (أخرى Decouverte) - M1 S1",
    "MCSN: نمذجة جزيئية ببرمجيات حرة / Modélisation moléculaire par logiciels (أخرى Decouverte) - M1 S1",
    "MCSN: طرق مطيافية للتوصيف الهيكلي / Méthodes spectroscopiques (أساسية Fondamentale) - M1 S2",
    "MCSN: كيمياء الأيضات الثانوية / Chimie des métabolites secondaires (أساسية Fondamentale) - M1 S2",
    "MCSN: اصطناع وتعديل المواد الطبيعية / Synthèse et modification des substances (أساسية Fondamentale) - M1 S2",
    "MCSN: التحقق من طرق التحليل الكمي / Validation des méthodes (أساسية Fondamentale) - M1 S2",
    "MCSN: مخبر تقنيات الفصل والتحليل / TP Techniques de séparation (أخرى Methodologie) - M1 S2",
    "MCSN: مخبر اصطناع النكهات والعطور / TP Synthèse d'arômes (أخرى Methodologie) - M1 S2",
    "MCSN: كيمياء المواد الخام والجزيئات النشطة / Chimie matières premières (أخرى Decouverte) - M1 S2",
    "MCSN: كيمياء الجزيئات العطرية / Chimie des molécules odorantes (أخرى Decouverte) - M1 S2",
    "MCSN: الصياغة الفيزيوكيميائية لمستحضرات التجميل / Formulations cosmétiques (أخرى Transversale) - M1 S2",
    "MCSN: علم الأحياء المجهري المطبق / Microbiologie appliquée (أساسية Fondamentale) - M2 S1",
    "MCSN: علم العقاقير العام / Pharmacognosie générale (أساسية Fondamentale) - M2 S1",
    "MCSN: طرق مطيافية للتحليل العنصري / Méthodes spectroscopiques analyse (أساسية Fondamentale) - M2 S1",
    "MCSN: اصطناع وتوصيف الجزيئات النشطة بيولوجياً / Synthèse bioactives (أساسية Fondamentale) - M2 S1",
    "MCSN: مخبر تقييم الخصائص المضادة للميكروبات / TP activités bioactives (أخرى Methodologie) - M2 S1",
    "MCSN: مخبر عقاقير وكيمياء نباتية / TP Phytochimie (أخرى Methodologie) - M2 S1",
    "MCSN: مخبر المعلوماتية الحيوية الهيكلية / TP Bio-informatique structurale (أخرى Methodologie) - M2 S1",
    "MCSN: بحث بيليوغرافي صياغة وأخلاقيات المهنة / Recherche bibliographique (أخرى Decouverte) - M2 S1",

    // --- Master Chimie Analytique (MCA) ---
    "MCA: كيمياء كهربائية تحليلية / Electrochimie Analytique (أساسية Fondamentale) - M1 S1",
    "MCA: تقنيات التحليل الكروماتوغرافي / Techniques d’Analyses Chromatographique (أساسية Fondamentale) - M1 S1",
    "MCA: كيمياء فيزيائية للسطوح والواجهات / Chimie-Physique des Surfaces (أساسية Fondamentale) - M1 S1",
    "MCA: التوازنات المتعددة في المحاليل / Multi-équilibres en solution (أساسية Fondamentale) - M1 S1",
    "MCA: برمجة في الكيمياء التحليلية / Programmation en chimie analytique (أخرى Methodologie) - M1 S1",
    "MCA: مخبر طرق الفصل والكروماتوغرافيا / TP Analyses Chromatographiques (أخرى Methodologie) - M1 S1",
    "MCA: تطبيقات كيمياء كهربائية تحليلية / TP Applications électrochimiques (أخرى Methodologie) - M1 S1",
    "MCA: ذكاء اصطناعي وتعلم آلي 1 / IA & Machine Learning 1 (أخرى Methodologie) - M1 S1",
    "MCA: التحاليل المرتبطة بالبيئة والمحيط / Analyses liées à l’environnement (أخرى Decouverte) - M1 S1",
    "MCA: اصطناع بيبليوغرافي وتحرير تقارير / Synthèse bibliographique (أخرى Transversale) - M1 S1",
    "MCA: طرق تحليلية مطيافية معمقة / Méthodes d’analyses spectroscopiques (أساسية Fondamentale) - M1 S2",
    "MCA: حركية كيميائية متطورة / Cinétique chimique avancée (أساسية Fondamentale) - M1 S2",
    "MCA: طرق مطيافية وبنية البلورات للعينات / Méthodes cristallographiques (أساسية Fondamentale) - M1 S2",
    "MCA: طرق فصل متطورة وتفاعل كروماتوغرافي / Méthodes séparatives avancées (أساسية Fondamentale) - M1 S2",
    "MCA: المؤهلات والتحققات التحليلية الكيميائية / Qualifications et validations (أخرى Methodologie) - M1 S2",
    "MCA: مخبر حركية وبلورات ومطيافية / TP Analyses spectroscopiques (أخرى Methodologie) - M1 S2",
    "MCA: ذكاء اصطناعي وتعلم آلي 2 / IA & Machine Learning 2 (أخرى Methodologie) - M1 S2",
    "MCA: كيمياء المواد النانوية وتصنيفها / Nanomatériaux (أخرى Decouverte) - M1 S2",
    "MCA: استكشاف البرمجيات الحرة والمفتوحة / Exploration de logiciels libre (أخرى Decouverte) - M1 S2",
    "MCA: تحليل العينات المعقدة: معالجة وتحضير / Analyse d'échantillons complexes (أساسية Fondamentale) - M2 S1",
    "MCA: كيمياء وتقنيات التزاوج التحليلي المتطورة / Techniques de couplage (أساسية Fondamentale) - M2 S1",
    "MCA: قياس الكيمياء كيميائيا وإحصاء يواكب التجربة / Chimiométrie et plans (أساسية Fondamentale) - M2 S1",
    "MCA: كيمياء كهربائية تطبيقية صناعية / Electrochimie appliquée (أساسية Fondamentale) - M2 S1",
    "MCA: مدخل في صياغة المركبات والمحاليل / Introduction formulation (أخرى Methodologie) - M2 S1",
    "MCA: مخبر تحضير واستخلاص العينات والتحليل / TP Préparation d'échantillons (أخرى Methodologie) - M2 S1",
    "MCA: مخبر تصميم التجارب والمقاييس الكيميائية / TP Plans d'expériences (أخرى Methodologie) - M2 S1",
    "MCA: أجهزة الاستشعار والمحسات الكيميائية / Capteurs chimiques (أخرى Decouverte) - M2 S1",

    // --- Master Chimie de l’environnement et l’eau (MCEE) ---
    "MCEE: كيمياء المياه ومعالجة فيزيائية كيميائية / Chimie de l'eau et traitements (أساسية Fondamentale) - M1 S1",
    "MCEE: كيمياء كهربائية تطبيقية للبيئة / Electrochimie appliquée (أساسية Fondamentale) - M1 S1",
    "MCEE: عمليات الأكسدة المتقدمة للملوثات / Procédés d’oxydation avancée (أساسية Fondamentale) - M1 S1",
    "MCEE: عمليات الأغشية وتحلية المياه الملوثة / Procédés membranaires (أساسية Fondamentale) - M1 S1",
    "MCEE: طرق الكروماتوغرافيا للفصل الكيميائي / Méthodes chromatographiques (أخرى Methodologie) - M1 S1",
    "MCEE: مخبر تحاليل وفحوصات المياه ومعالجتها / TP traitement des eaux (أخرى Methodologie) - M1 S1",
    "MCEE: ذكاء اصطناعي وتعلم آلي 1 / IA & Machine Learning 1 (أخرى Methodologie) - M1 S1",
    "MCEE: مخبر كيمياء كهربائية مطبقة جودة المحيط / TP electrochimie appliquée (أخرى Methodologie) - M1 S1",
    "MCEE: أساسيات علم الأحياء والميكروبات الكيمائية / Éléments de microbiologie (أخرى Decouverte) - M1 S1",
    "MCEE: هيدروكيمياء جودة المياه / Hydrochimie (أخرى Decouverte) - M1 S1",
    "MCEE: كيمياء خضراء وتنمية مستدامة / Chimie verte et développement (أساسية Fondamentale) - M1 S2",
    "MCEE: تحليل التربة ومعالجة النفايات الصلبة / Analyse du sol & déchets (أساسية Fondamentale) - M1 S2",
    "MCEE: معالجات حيوية بيولوجية متقدمة للمياه / Procédés de traitements bio (أساسية Fondamentale) - M1 S2",
    "MCEE: طرق مطيافية لتحليل العينات البيئية / Méthodes spectroscopiques (أساسية Fondamentale) - M1 S2",
    "MCEE: مخبر كيمياء خضراء وتنمية مستدامة / TP chimie verte (أخرى Methodologie) - M1 S2",
    "MCEE: مخبر تحاليل التربة البيئية والمعالج البيولوجي / TP analyse sol & bio (أخرى Methodologie) - M1 S2",
    "MCEE: مخبر الاستشعار الكيميائي بالتحاليل المطيافية / TP Méthodes spectrosco (أخرى Methodologie) - M1 S2",
    "MCEE: ذكاء اصطناعي وتعلم آلي 2 / IA & Machine Learning 2 (أخرى Methodologie) - M1 S2",
    "MCEE: كيمياء المركبات التناسقية السطحية / Chimie complexes coordination (أخرى Decouverte) - M1 S2",
    "MCEE: تسيير وتثمين النفايات العضوية / Gestion valorisation déchets (أخرى Decouverte) - M1 S2",
    "MCEE: تقنيات التحرير وصياغة التقارير / Techniques de rédaction (أخرى Transversale) - M1 S2",
    "MCEE: كيمياء الغلاف الجوي ومراقبة الهواء / Chimie de l'atmosphère (أساسية Fondamentale) - M2 S1",
    "MCEE: الحفز الكيميائي وحماية المحيط / Catalyse et environnement (أساسية Fondamentale) - M2 S1",
    "MCEE: المواد التقليدية والناشئة لإزالة التلوث / Matériaux à dépollution (أساسية Fondamentale) - M2 S1",
    "MCEE: النفايات الخطرة والملوثات الكيميائية الناشئة / Déchets dangereux (أساسية Fondamentale) - M2 S1",
    "MCEE: مقاييس الكيمياء والنسب الكروماتوغرافية / Chimiométrie (أخرى Methodologie) - M2 S1",
    "MCEE: مخبر تقنيات الفصل البيئي وإزالة التلوث / TP techniques séparatives (أخرى Methodologie) - M2 S1",
    "MCEE: طاقات متجددة وتطبيقات كهروبيئية / Energies renouvelables (أخرى Decouverte) - M2 S1",
    "MCEE: المحسات واللواقط الكهروبيئية المتقدمة / Capteurs chimiques (أخرى Decouverte) - M2 S1",

    // --- Master Chimie des matériaux (MCM) ---
    "MCM: كيمياء الحالة الصلبة للمواد / Chimie du solide (أساسية Fondamentale) - M1 S1",
    "MCM: مخطط الأطوار للتراكيب الصلبة / Diagramme des phases (أساسية Fondamentale) - M1 S1",
    "MCM: طرق تركيب وصياغة المواد 1 / Méthodes d’élaboration 1 (أساسية Fondamentale) - M1 S1",
    "MCM: تقنيات الفحص والمجهر للمواد 1 / Caractérisation matériaux 1 (أساسية Fondamentale) - M1 S1",
    "MCM: مخبر صياغة وتخليق الأنسجة المادية 1 / TP Méthodes d’élaboration 1 (أخرى Methodologie) - M1 S1",
    "MCM: مخبر قياس جودة وخصائص بنية المواد 1 / TP Caractérisation 1 (أخرى Methodologie) - M1 S1",
    "MCM: ذكاء اصطناعي وتعلم آلي 1 / IA & Machine Learning 1 (أخرى Methodologie) - M1 S1",
    "MCM: الخصائص الفيزيائية والكيميائية للمواد / Propriétés matériaux (أخرى Methodologie) - M1 S1",
    "MCM: تكنولوجيا المواد النانوية الدقيقة / Nanosciences nanotech (أخرى Decouverte) - M1 S1",
    "MCM: طرق التحليل الحراري للمكونات الكيميائية / Méthodes thermiques (أخرى Decouverte) - M1 S1",
    "MCM: متانة المواد ومقاومة التآكل والتدوير / Durabilité & recyclage (أخرى Transversale) - M1 S1",
    "MCM: تطبيقات كيمياء كهربائية على أسطح المواد / Electrochimie Appliquée (أساسية Fondamentale) - M1 S2",
    "MCM: طرق تركيب وتخليق جودة المواد 2 / Méthodes d’élaboration 2 (أساسية Fondamentale) - M1 S2",
    "MCM: مواد ومركبات ذكية وفاعلة / Matériaux fonctionnels (أساسية Fondamentale) - M1 S2",
    "MCM: تقنيات فحص ودراسة أسطح المواد 2 / Caractérisation matériaux 2 (أساسية Fondamentale) - M1 S2",
    "MCM: مخبر طرق تفاعل الأشعة والمقاييس المطيافية / TP Méthodes spectroscopiques (أخرى Methodologie) - M1 S2",
    "MCM: مخبر نمذجة المركبات وتطوير جودة التصنيع / Modélisation des Matériaux (أخرى Methodologie) - M1 S2",
    "MCM: جودة التحاليل الإحصائية وتخطيط التجارب / Chimiométrie & plans (أخرى Methodologie) - M1 S2",
    "MCM: ذكاء اصطناعي وتعلم آلي ملموس / IA & Machine Learning (أخرى Methodologie) - M1 S2",
    "MCM: كيمياء أشباه الموصلات والتطبيقات الذكية / Semi-conducteurs (أخرى Decouverte) - M1 S2",
    "MCM: المواد والشوائب الكيميائية الملوثة الصاعدة / Matériaux polluants émergents (أخرى Decouverte) - M1 S2",
    "MCM: المعايير البسيطة لاختيار وانتقاء المواد / Choix des Matériaux (أخرى Transversale) - M1 S2",
    "MCM: كيمياء فيزيائية وبنية واجهات المواد / Chimie Physique des Surfaces (أساسية Fondamentale) - M2 S1",
    "MCM: تطبيقات الجزيئات الفوقية بالحالة الصلبة / Application supramolécules (أساسية Fondamentale) - M2 S1",
    "MCM: المواد النانوية لحفظ المتطلبات البيئية / Nanomatériaux Dev Durable (أساسية Fondamentale) - M2 S1",
    "MCM: نمو وبلورة الهياكل البلورية الدقيقة / Croissance cristalline (أساسية Fondamentale) - M2 S1",
    "MCM: مخبر نمذجة جزيئات وخصائص المواد والصلابة / TP Modélisation Matériaux (أخرى Methodologie) - M2 S1",
    "MCM: استكشاف الرقمنة البرمجية المعتمدة بالكلية / Exploration logiciels matériaux (أخرى Methodologie) - M2 S1",
    "MCM: مخبر صياغة وتصنيع السبائك والمواد 2 / TP Elaboration Matériaux 2 (أخرى Methodologie) - M2 S1",
    "MCM: مخبر قياس بنيات الأسطح للأجسام الجافة 2 / TP Caractérisation Matériaux 2 (أخرى Methodologie) - M2 S1",
    "MCM: المكثفات الفائقة ومحسات الكهرباء الكيميائية / Capteurs & supercondensateurs (أخرى Decouverte) - M2 S1",

    // --- Master Chimie Organique (MCO) ---
    "MCO: آليات معقدة في تخليق المركبات العضوية / Mécanismes en Synthèse (أساسية Fondamentale) - M1 S1",
    "MCO: كيمياء المركبات العضوية الحلقية غير المتجانسة / Chimie Hétérocyclique (أساسية Fondamentale) - M1 S1",
    "MCO: كيمياء العناصر غير المتجانسة بالمركبات / Hétérochimie Organique (أساسية Fondamentale) - M1 S1",
    "MCO: طرق وتقنيات استخلاص وفصل المركبات العضوية / Techniques de Séparation (أساسية Fondamentale) - M1 S1",
    "MCO: مخبر طرق الاصطناع العضوي الدقيق وسوائل الفرز / TP Synthèse Organique 1 (أخرى Methodologie) - M1 S1",
    "MCO: مخبر أساليب الفصل والاستخلاص والذوبان / TP Techniques Séparation (أخرى Methodologie) - M1 S1",
    "MCO: ذكاء اصطناعي وتعلم آلي متقدم مخصص / IA & Machine Learning 2 (أخرى Methodologie) - M1 S1",
    "MCO: كيمياء خضراء وتخليق صديق للمحيط والبيئة / Chimie Verte & Développement (أخرى Decouverte) - M1 S1",
    "MCO: مركبات الكيمياء النشطة سطحياً ومستحلبات / Tensioactifs (أخرى Decouverte) - M1 S1",
    "MCO: الكيمياء العضوية المعدنية والتنشيط بالحفز / Chimie Organométallique (أساسية Fondamentale) - M1 S2",
    "MCO: كيمياء عضوية متطورة ومقاييس الأطياف / Chimie Organique Avancée (أساسية Fondamentale) - M1 S2",
    "MCO: خطط واستراتيجيات الاصطناع والتحليل العكسي / Stratégies de Synthèse (أساسية Fondamentale) - M1 S2",
    "MCO: كيمياء وتقنيات مطيافية كهرومغناطيسية متطورة / Techniques Spectroscopiques (أساسية Fondamentale) - M1 S2",
    "MCO: مخبر اصطناع المركبات العضوية وهندستها 2 / TP Synthèse Organique II (أخرى Methodologie) - M1 S2",
    "MCO: مخبر تطبيقات التحاليل ومسح الأطياف الجزيئية 2 / TP Techniques Spectrosco (أخرى Methodologie) - M1 S2",
    "MCO: البرمجيات الحرة والمكتبات الرقمية المستعملة / Logiciels & Outils Informatique (أخرى Methodologie) - M1 S2",
    "MCO: معايير وأساسيات الذكاء الاصطناعي 2 / IA & Machine Learning (أخرى Methodologie) - M1 S2",
    "MCO: مستحضرات التجميل وتكامل الأنسجة الكيميائية / Cosmétologie (أخرى Decouverte) - M1 S2",
    "MCO: تفاعلات الكيمياء الكهربائية العضوية صناعياً / Electrochimie Organique (أخرى Decouverte) - M1 S2",
    "MCO: تقنيات صياغة الأوراق العلمية ونشر البحوث / Rédaction Académique (أخرى Transversale) - M1 S2",
    "MCO: كيمياء المنتجات والزيوت والمواد العضوية الطبيعية / Chimie Produits Naturels (أساسية Fondamentale) - M2 S1",
    "MCO: تفاعلات الاصطناع العضوي غير المتماثل الدقيق / Synthèse Asymétrique (أساسية Fondamentale) - M2 S1",
    "MCO: المعايير الكيميائية لصياغة مكاملات الأدوية / Chimie Médicinale (أساسية Fondamentale) - M2 S1",
    "MCO: كيمياء الأصبغة والمواد المتلونة وتصنيعها / Colorants Propriétés (أساسية Fondamentale) - M2 S1",
    "MCO: مخبر التخليق العضوي اليدوي ومطابقة العينات 3 / TP Synthèse Organique 3 (أخرى Methodologie) - M2 S1",
    "MCO: مخبر نمذجة جزيئية وهندسة فضاءات المستحلب / Modélisation Moléculaire (أخرى Methodologie) - M2 S1",
    "MCO: مخبر طرق تخليق عضوية ناشئة غير ملوثة / Nouvelles Techniques (أخرى Methodologie) - M2 S1",
    "MCO: كيمياء وصناعة العطور والمواد العطرية الطيارة / Chimie Arômes & Parfums (أخرى Decouverte) - M2 S1",
    "MCO: صياغة وتثبيت مستحضرات التجميل وتعديلاتها / Formulation Cosmétique (أخرى Decouverte) - M2 S1",

    // --- Master Chimie Pharmaceutique (MCP) ---
    "MCP: كيمياء هتروحلقية للمركبات الصيدلانية / Chimie organique hétérocyclique (أساسية Fondamentale) - M1 S1",
    "MCP: طرق التحليل المطيافي وتفسير بنى المركبات / Méthodes spectroscopiques (أساسية Fondamentale) - M1 S1",
    "MCP: تكنولوجيا صياغة الأدوية والصيدلة الجالينوسية / Pharmacie galénique (أساسية Fondamentale) - M1 S1",
    "MCP: جزيئات حيوية نشطة وطرق استخلاص الأدوية / Molécules bioactives (أساسية Fondamentale) - M1 S1",
    "MCP: كيمياء حيوية تطبيقية وعلم الأحياء المجهري / Biochimie Microbiologie (أخرى Methodologie) - M1 S1",
    "MCP: مخبر تقنيات استخلاص وتحليل المادة الحية / TP Méthodes d’extraction (أخرى Methodologie) - M1 S1",
    "MCP: كيمياء المفاعلات وتفاعلات حيوية في صناعة الدواء / Réacteurs chimiques (أخرى Decouverte) - M1 S1",
    "MCP: ذكاء اصطناعي وتعلم آلي صيدلاني تطبيقي 1 / IA & Machine Learning 1 (أخرى Transversale) - M1 S1",
    "MCP: الاصطناع غير المتماثل والتناظر الكيرالي الطبي / Synthèse asymétrique (أساسية Fondamentale) - M1 S2",
    "MCP: صيدلة كيميائية وعلم العقاقير الطبي والنباتي / Pharmacognosie phytochimie (أساسية Fondamentale) - M1 S2",
    "MCP: لفصل الكروماتوغرافي والترحيل الكهربائي الطبي / Méthodes séparatives (أساسية Fondamentale) - M1 S2",
    "MCP: كيمياء صيدلانية غير عضوية ومعادن الدواء / Chimie inorganique pharm (أساسية Fondamentale) - M1 S2",
    "MCP: جودة ورقابة الهياكل الدوائية وتركيزها / Contrôle qualité (أخرى Methodologie) - M1 S2",
    "MCP: مخبر نمذجة جزيئية لتطوير الأدوية وتصميم جزيئات / Drug Design & IA (أخرى Methodologie) - M1 S2",
    "MCP: حفز الكيمياء العضوية المعدنية بالصناعات / Catalyse organométallique (أخرى Decouverte) - M1 S2",
    "MCP: ذكاء اصطناعي ونظم محاكاة الجزيئات الصيدلانية 2 / IA & Machine Learning 2 (أخرى Decouverte) - M1 S2",
    "MCP: بوليمرات ومستحلبات مستخدمة في حمل الدواء / Polymères appliqués (أساسية Fondamentale) - M2 S1",
    "MCP: كيمياء وتقنيات اقتران الأجهزة للتحليل الدوائي / Méthodes de couplage (أساسية Fondamentale) - M2 S1",
    "MCP: كيمياء حركية وتصفية الدواء بجامدة الجسم / Biopharmacie pharmacocinétique (أساسية Fondamentale) - M2 S1",
    "MCP: جودة والتحقق من طرق الفحص بالذكاء الاصطناعي / Métrologie IA (أساسية Fondamentale) - M2 S1",
    "MCP: كيمياء علاجية ومقايسات الفعالية الحيوية / Chimie thérapeutique (أخرى Methodologie) - M2 S1",
    "MCP: مخبر تركيب وتحضير الوصفات والمحاليل الصيدلية / Formulations pharmaceutiques (أخرى Methodologie) - M2 S1",
    "MCP: الهندسة العكسية للمستحضرات الصيدلانية المصنعة / Reverse engineering (أخرى Decouverte) - M2 S1",
    "MCP: استكشاف أساليب البرمجة ومقاييس براءات الاختراع / Exploration logiciels ph (أخرى Decouverte) - M2 S1"
  ]
};

const TEACHER_RANKS = [
  "بروفيسور (Professeur)",
  "أستاذ محاضر أ (MCA)",
  "أستاذ محاضر ب (MCB)",
  "أستاذ مساعد أ (MAA)",
  "أستاذ مساعد ب (MAB)"
];

const LOCAL_STORAGE_WISHES_BACKUP = "ouargla_wishes_backup";

const getModuleLevel = (module: string, dept: string): string => {
  if (!module) return "";
  if (dept === 'common') {
    if (module.includes('S3')) return "ليسانس سنة ثانية L2";
    if (module.includes('S1')) return "ليسانس سنة أولى L1";
    return "ليسانس سنة أولى L1";
  }
  if (module.includes('L1')) return "ليسانس سنة أولى L1";
  if (module.includes('L2')) return "ليسانس سنة ثانية L2";
  if (module.includes('L3')) return "ليسانس سنة ثالثة L3";
  if (module.includes('M1')) return "ماستر سنة أولى M1";
  if (module.includes('M2')) return "ماستر سنة ثانية M2";
  return "";
};

const getModulesForLevel = (dept: string, level: string): string[] => {
  const allMods = MODULES[dept] || [];
  if (!level) return allMods;
  
  return allMods.filter(mod => {
    if (dept === 'common') {
      if (level === "ليسانس سنة أولى L1") return mod.includes('S1');
      if (level === "ليسانس سنة ثانية L2") return mod.includes('S3');
      return false;
    }
    if (level === "ليسانس سنة أولى L1") return mod.includes('L1');
    if (level === "ليسانس سنة ثانية L2") return mod.includes('L2');
    if (level === "ليسانس سنة ثالثة L3") return mod.includes('L3');
    if (level === "ماستر سنة أولى M1") return mod.includes('M1');
    if (level === "ماستر سنة ثانية M2") return mod.includes('M2');
    return false;
  });
};

const CHEMISTRY_SPECIALTIES: Record<string, string> = {
  all: "جميع تخصصات الماستر الكيميائية",
  mcsn: "ماستر كيمياء المواد الطبيعية (Chimie des substances naturelles)",
  mca: "ماستر كيمياء تحليلية (Chimie Analytique)",
  mcee: "1er ماستر كيمياء البيئة والمحيط (Chimie de l’environnement et l’eau)",
  mcm: "ماستر كيمياء المواد (Chimie des matériaux)",
  mco: "ماستر كيمياء عضوية (Chimie Organique)",
  mcp: "ماستر كيمياء صيدلانية (Chimie Pharmaceutique)"
};

const parseModuleSpecialtyAndName = (moduleName: string) => {
  if (moduleName.startsWith("MCSN:")) {
    return {
      specialty: "كيمياء المواد الطبيعية (Substances Naturelles)",
      cleanName: moduleName.replace("MCSN:", "").trim(),
      code: "mcsn"
    };
  }
  if (moduleName.startsWith("MCA:")) {
    return {
      specialty: "كيمياء تحليلية (Analytique)",
      cleanName: moduleName.replace("MCA:", "").trim(),
      code: "mca"
    };
  }
  if (moduleName.startsWith("MCEE:")) {
    return {
      specialty: "كيمياء البيئة والمحيط (Environnement & Eau)",
      cleanName: moduleName.replace("MCEE:", "").trim(),
      code: "mcee"
    };
  }
  if (moduleName.startsWith("MCM:")) {
    return {
      specialty: "كيمياء المواد (Matériaux)",
      cleanName: moduleName.replace("MCM:", "").trim(),
      code: "mcm"
    };
  }
  if (moduleName.startsWith("MCO:")) {
    return {
      specialty: "كيمياء عضوية (Organique)",
      cleanName: moduleName.replace("MCO:", "").trim(),
      code: "mco"
    };
  }
  if (moduleName.startsWith("MCP:")) {
    return {
      specialty: "كيمياء صيدلانية (Pharmaceutique)",
      cleanName: moduleName.replace("MCP:", "").trim(),
      code: "mcp"
    };
  }
  return {
    specialty: "",
    cleanName: moduleName,
    code: ""
  };
};

const getFilteredModulesList = (dept: string, level: string, semester: 'S1' | 'S2', specialty: string = 'all'): string[] => {
  if (!dept) return [];
  const baseModules = getModulesForLevel(dept, level);
  
  return baseModules.filter(mod => {
    // If chemistry Master level and a specific specialty filter is chosen
    if (dept === 'chemistry' && (level.includes('ماستر') || level.includes('M1') || level.includes('M2')) && specialty !== 'all') {
      if (specialty === 'mcsn' && !mod.startsWith('MCSN:')) return false;
      if (specialty === 'mca' && !mod.startsWith('MCA:')) return false;
      if (specialty === 'mcee' && !mod.startsWith('MCEE:')) return false;
      if (specialty === 'mcm' && !mod.startsWith('MCM:')) return false;
      if (specialty === 'mco' && !mod.startsWith('MCO:')) return false;
      if (specialty === 'mcp' && !mod.startsWith('MCP:')) return false;
    }

    if (semester === 'S1') {
      // S1 is first semester: contains S1, S3, S5, or doesn't list S2/S4/S6 explicitly
      // Math & Physics only have S1 modules which are S1.
      return mod.includes('S1') || mod.includes('S3') || mod.includes('S5') || 
            (!mod.includes('S2') && !mod.includes('S4') && !mod.includes('S6'));
    } else {
      // S2 is second semester: contains S2, S4, S6
      return mod.includes('S2') || mod.includes('S4') || mod.includes('S6');
    }
  });
};

export default function PedagogicalWishes({ onBack, logoUrl }: PedagogicalWishesProps) {
  // Navigation / Login States
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [teacherRank, setTeacherRank] = useState('');
  const [teacherPass, setTeacherPass] = useState('');
  const [isTeacherLoggedIn, setIsTeacherLoggedIn] = useState(false);
  
  // Admin Login States
  const [adminPasscode, setAdminPasscode] = useState('');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState<{ name: string; dept: string; email: string } | null>(null);
  const [adminError, setAdminError] = useState('');

  // Form Input States
  const [department, setDepartment] = useState('');
  const [moduleName, setModuleName] = useState('');
  const [yearLevel, setYearLevel] = useState('');
  const [selectedSemester, setSelectedSemester] = useState<'S1' | 'S2'>('S1');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [lessonTypes, setLessonTypes] = useState<string[]>([]);
  const [groupCount, setGroupCount] = useState('');
  const [notes, setNotes] = useState('');

  // Draft List (Professor accumulates wishes before confirming)
  const [draftWishes, setDraftWishes] = useState<any[]>([]);
  const [editingWish, setEditingWish] = useState<any | null>(null);

  // Submissions lists (fetched from backend)
  const [wishes, setWishes] = useState<PedagogicalWish[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loginError, setLoginError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Email notifications log state
  const [emails, setEmails] = useState<any[]>([]);
  const [emailsLoading, setEmailsLoading] = useState(false);
  const [adminFilterDept, setAdminFilterDept] = useState('all');
  const [adminFilterStatus, setAdminFilterStatus] = useState('all'); // 'all', 'pending', 'accepted', 'rejected'
  const [showEmailsLog, setShowEmailsLog] = useState(false);
  const [adminSearchTerm, setAdminSearchTerm] = useState('');
  const [notificationToast, setNotificationToast] = useState<{
    show: boolean;
    teacherName: string;
    teacherEmail: string;
    moduleName: string;
    subject: string;
    body: string;
  } | null>(null);


  // Load and fetch initial states
  useEffect(() => {
    fetchWishes();
    fetchEmails();
    const storedEmail = localStorage.getItem('teacher_email');
    const storedName = localStorage.getItem('teacher_name');
    const storedRank = localStorage.getItem('teacher_rank');
    if (storedEmail) {
      setTeacherEmail(storedEmail);
      setIsTeacherLoggedIn(true);
      if (storedName) setTeacherName(storedName);
      if (storedRank) setTeacherRank(storedRank);
    }
  }, []);

  // Silent background polling every 15 seconds to keep choices synchronized when multiple professors are online
  useEffect(() => {
    if (!isTeacherLoggedIn && !isAdminLoggedIn) return;
    const interval = setInterval(() => {
      // Fetch wishes silently without resetting full loading screen spinner
      fetch('/api/wishes')
        .then(res => {
          if (res.ok) return res.json();
        })
        .then(data => {
          if (data) {
            setWishes(data);
            localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(data));
          }
        })
        .catch(err => console.debug("Silent background sync failed, offline fallback remains active", err));
    }, 15000);
    return () => clearInterval(interval);
  }, [isTeacherLoggedIn, isAdminLoggedIn]);

  // Load drafted wishes from localStorage specifically for logged-in teacher context
  useEffect(() => {
    if (isTeacherLoggedIn && teacherEmail) {
      const savedDraft = localStorage.getItem(`ouargla_draft_wishes_${teacherEmail.trim().toLowerCase()}`);
      if (savedDraft) {
        try {
          setDraftWishes(JSON.parse(savedDraft));
        } catch (e) {
          console.error("Failed to parse saved draft wishes", e);
        }
      } else {
        setDraftWishes([]);
      }
    } else {
      setDraftWishes([]);
    }
  }, [isTeacherLoggedIn, teacherEmail]);

  // Persist drafted wishes list in localStorage on change
  useEffect(() => {
    if (isTeacherLoggedIn && teacherEmail && draftWishes.length > 0) {
      localStorage.setItem(`ouargla_draft_wishes_${teacherEmail.trim().toLowerCase()}`, JSON.stringify(draftWishes));
    } else if (isTeacherLoggedIn && teacherEmail && draftWishes.length === 0) {
      localStorage.removeItem(`ouargla_draft_wishes_${teacherEmail.trim().toLowerCase()}`);
    }
  }, [draftWishes, isTeacherLoggedIn, teacherEmail]);

  // Helpers to calculate capacity and slots
  const getModuleSlotStatusFromList = (modName: string, wishesList: PedagogicalWish[]) => {
    const peerWishes = wishesList.filter(w => 
      w.module_name === modName &&
      w.teacher_email.toLowerCase() !== teacherEmail.trim().toLowerCase()
    );

    let coursHolder: { name: string; rank: string } | null = null;
    let tdGroupsCount = 0;
    let tpGroupsCount = 0;

    const tdHolders: Array<{ name: string; rank: string; groups: number }> = [];
    const tpHolders: Array<{ name: string; rank: string; groups: number }> = [];

    peerWishes.forEach(w => {
      if (w.lesson_types?.includes('Cours')) {
        coursHolder = { name: w.teacher_name, rank: w.teacher_rank };
      }
      if (w.lesson_types?.includes('TD')) {
        const count = w.group_count ? Number(w.group_count) : 1;
        tdGroupsCount += count;
        tdHolders.push({ name: w.teacher_name, rank: w.teacher_rank, groups: count });
      }
      if (w.lesson_types?.includes('TP')) {
        const count = w.group_count ? Number(w.group_count) : 1;
        tpGroupsCount += count;
        tpHolders.push({ name: w.teacher_name, rank: w.teacher_rank, groups: count });
      }
    });

    return {
      cours: {
        taken: !!coursHolder,
        holder: coursHolder,
        max: 1
      },
      td: {
        takenCount: tdGroupsCount,
        holders: tdHolders,
        max: 3,
        isFull: tdGroupsCount >= 3
      },
      tp: {
        takenCount: tpGroupsCount,
        holders: tpHolders,
        max: 3,
        isFull: tpGroupsCount >= 3
      },
      isExhausted: !!coursHolder && tdGroupsCount >= 3 && tpGroupsCount >= 3
    };
  };

  const getModuleSlotStatus = (modName: string) => {
    return getModuleSlotStatusFromList(modName, wishes);
  };

  // Helper to check if any chemistry fundamental module option is still available
  const isAnyFundamentalChemistryOptionAvailable = (): boolean => {
    const chemFundMods = MODULES.chemistry || [];
    const fundMods = chemFundMods.filter(mod => mod.includes('أساسية') || mod.includes('Fondamentale'));
    
    if (fundMods.length === 0) return false;

    return fundMods.some(modName => {
      const stats = getModuleSlotStatus(modName);
      // Available means either Cours is free, OR TD isn't full, OR TP isn't full.
      return !stats.cours.taken || !stats.td.isFull || !stats.tp.isFull;
    });
  };

  const fetchWishes = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/wishes');
      if (res.ok) {
        const data = await res.json();
        setWishes(data);
        // Also sync local storage so fallback is updated
        localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(data));
      } else {
        // Fallback to localStorage backup
        const backup = localStorage.getItem(LOCAL_STORAGE_WISHES_BACKUP);
        if (backup) {
          setWishes(JSON.parse(backup));
        }
      }
    } catch (err) {
      console.error("Error fetching wishes:", err);
      // Fallback to localStorage backup
      const backup = localStorage.getItem(LOCAL_STORAGE_WISHES_BACKUP);
      if (backup) {
        try {
          setWishes(JSON.parse(backup));
        } catch (e) {
          console.error("Error parsing backup wishes", e);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEmails = async () => {
    setEmailsLoading(true);
    try {
      const res = await fetch('/api/emails');
      if (res.ok) {
        const data = await res.json();
        setEmails(data);
      }
    } catch (err) {
      console.error("Error fetching emails log:", err);
    } finally {
      setEmailsLoading(false);
    }
  };

  // Admin: Update wish status & trigger automatic email toast notification
  const handleUpdateWishStatus = async (id: string, newStatus: 'pending' | 'accepted' | 'rejected') => {
    try {
      const wishToUpdate = wishes.find(w => w.id === id);
      if (!wishToUpdate) return;

      const res = await fetch(`/api/wishes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ...wishToUpdate, status: newStatus })
      });

      if (res.ok) {
        const data = await res.json();
        const updated = wishes.map(w => w.id === id ? { ...w, status: newStatus } : w);
        // Update local state and sync storage
        setWishes(updated);
        try {
          localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updated));
        } catch(e) {}
        
        if (data.emailNotificationSent) {
          // Trigger a beautiful visual popup/alert or toast
          setNotificationToast({
            show: true,
            teacherName: data.emailDetails.teacherName,
            teacherEmail: data.emailDetails.teacherEmail,
            moduleName: data.emailDetails.moduleName,
            subject: data.emailDetails.subject,
            body: data.emailDetails.body
          });
          // Refresh email logs
          fetchEmails();
          
          // Clear toast automatically after 7 seconds
          setTimeout(() => {
            setNotificationToast(prev => prev && prev.teacherEmail === data.emailDetails.teacherEmail ? null : prev);
          }, 7000);
        }
      } else {
        throw new Error("Server rejected state update");
      }
    } catch (err) {
      console.warn("Using offline fallback for wish status update:", err);
      const updated = wishes.map(w => w.id === id ? { ...w, status: newStatus } : w);
      setWishes(updated);
      try {
        localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updated));
      } catch (e) {}
    }
  };

  // Login triggers
  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!teacherEmail.trim()) {
      setLoginError('الرجاء إدخال البريد الإلكتروني الجامعي');
      return;
    }

    const emailLower = teacherEmail.trim().toLowerCase();
    if (!emailLower.endsWith('@univ-ouargla.dz')) {
      setLoginError('يجب استخدام بريد إلكتروني مهني ينتهي بنطاق @univ-ouargla.dz لضمان التوثيق الصحيح');
      return;
    }

    if (!teacherName.trim()) {
      setLoginError('الرجاء كتابة الاسم واللقب بالكامل');
      return;
    }

    if (!teacherRank) {
      setLoginError('الرجاء اختيار رتبتكم العلمية الحالية');
      return;
    }

    // Accept login successfully (any passcode works, or let it be optional to remove limit)
    localStorage.setItem('teacher_email', emailLower);
    localStorage.setItem('teacher_name', teacherName.trim());
    localStorage.setItem('teacher_rank', teacherRank);
    
    setIsTeacherLoggedIn(true);
    setDraftWishes([]);
  };

  const handleTeacherLogout = () => {
    localStorage.removeItem('teacher_email');
    localStorage.removeItem('teacher_name');
    localStorage.removeItem('teacher_rank');
    setTeacherEmail('');
    setTeacherName('');
    setTeacherRank('');
    setTeacherPass('');
    setIsTeacherLoggedIn(false);
    setDraftWishes([]);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');

    if (!adminPasscode.trim()) {
      setAdminError('يرجى إدخال رمز المرور للولوج');
      return;
    }

    // Verify passcode through the server
    fetch('/api/admin/login', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode: adminPasscode })
    })
    .then(res => {
      if (!res.ok) {
        return res.json().then(data => {
          throw new Error(data.message || 'رمز مرور غير صحيح أو غير مصرح به');
        });
      }
      return res.json();
    })
    .then(data => {
      if (data.success) {
        setIsAdminLoggedIn(true);
        setAdminUser(data.adminUser);
        if (data.adminUser && data.adminUser.dept !== 'all') {
          setAdminFilterDept(data.adminUser.dept);
        } else {
          setAdminFilterDept('all');
        }
        fetchWishes();
        fetchEmails();
      } else {
        setAdminError(data.message || 'رمز مرور غير صحيح أو غير مصرح به');
      }
    })
    .catch((err) => {
      // Local/Static fallback validation when server is unreachable (i.e. Vercel static deployment)
      const trimmed = adminPasscode.trim();
      const DEPT_ACCOUNTS_CLIENT: Record<string, { name: string; dept: string; email: string }> = {
        "math_dept_2026": {
          name: "رئيس قسم الرياضيات",
          dept: "math",
          email: "brahimtel@yahoo.fr"
        },
        "physics_dept_2026": {
          name: "رئيس قسم الفيزياء",
          dept: "physics",
          email: "dept.phy@gmail.com"
        },
        "chemistry_dept_2026": {
          name: "رئيس قسم الكيمياء",
          dept: "chemistry",
          email: "pg.dep.chemie@gmail.com"
        },
        "common_dept_2026": {
          name: "رئيس جذع مشترك علوم المادة",
          dept: "common",
          email: "youcef.ba.benzahi@gmail.com"
        },
        "ouargla2026": {
          name: "العميد / الإدارة العامة",
          dept: "all",
          email: "kebili.nacira@gmail.com"
        }
      };

      const matched = DEPT_ACCOUNTS_CLIENT[trimmed];
      if (matched) {
        setIsAdminLoggedIn(true);
        setAdminUser(matched);
        if (matched.dept !== 'all') {
          setAdminFilterDept(matched.dept);
        } else {
          setAdminFilterDept('all');
        }
        // Attempt to fetch from offline state / mock any wishes
        fetchWishes();
        fetchEmails();
      } else {
        setAdminError('رمز مرور غير صحيح أو غير متصل بالخادم');
      }
    });
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setAdminUser(null);
    setAdminPasscode('');
    setAdminFilterDept('all');
  };

  // Toggle/check lesson types (Single selection as requested)
  const handleToggleLessonType = (type: string) => {
    if (lessonTypes.includes(type)) {
      setLessonTypes([]); // Toggle off
    } else {
      setLessonTypes([type]); // Exclusively select this one
    }
  };

  // Add a wish to the drafted list
  const handleAddWishToDraft = () => {
    setErrorMessage('');

    if (!department) {
      setErrorMessage('الرجاء اختيار القسم أولاً');
      return;
    }
    if (!moduleName) {
      setErrorMessage('الرجاء اختيار المادة التدريسية');
      return;
    }
    if (!yearLevel) {
      setErrorMessage('الرجاء تحديد السنة الدراسية');
      return;
    }
    if (lessonTypes.length === 0) {
      setErrorMessage('على الأقل، يرجى اختيار نوع واحد من الحصص (محاضرة، أعمال موجهة أو أعمال تطبيقية)');
      return;
    }

    // 1. Double Booking Check (Within own active draft)
    const isAlreadyInDraft = draftWishes.some(w => w.module_name === moduleName);
    if (isAlreadyInDraft) {
      setErrorMessage('⚠️ عذراً، لقد قمت بإضافة هذه المادة بالفعل إلى قائمتك الحالية للمسودة! يرجى اختيار مادة أخرى لتكملة باقي الحصص الـ 6.');
      return;
    }

    // 2. Double Booking Check (Within previously submitted active wishes in the database)
    const isAlreadySubmitted = wishes.some(w => 
      w.teacher_email.toLowerCase() === teacherEmail.trim().toLowerCase() && 
      w.module_name === moduleName
    );
    if (isAlreadySubmitted) {
      setErrorMessage('⚠️ عذراً، لقد قمت بتقديم طلب رغبة بيداغوجية لهذه المادة مسبقاً وتأكيد إرسالها للقسم! يمكنك الاختيار من باقي المواد المتوفرة.');
      return;
    }

    // 3. Max 6 drafted wishes constraint
    if (draftWishes.length >= 6) {
      setErrorMessage('⚠️ عذراً، لا يمكن إضافة أكثر من 6 رغبات بيداغوجية! قائمتك الحالية مكتملة، يرجى إرسالها الآن للإدارة.');
      return;
    }

    // 4. Overbooking / Slot capacity checks based on peers
    const stats = getModuleSlotStatus(moduleName);
    const chosenType = lessonTypes[0]; // as only one type is chosen

    if (chosenType === 'Cours' && stats.cours.taken) {
      setErrorMessage(`⚠️ عذراً، لا يمكن اختيار محاضرة (Cours) لهذه المادة! تم حجزها مسبقاً من طرف الأستاذ ${stats.cours.holder?.name} (${stats.cours.holder?.rank}). يرجى التنسيق البيداغوجي أو اختيار خيار بيداغوجي آخر (أعمال موجهة/تطبيقية) أو مادة أخرى.`);
      return;
    }
    
    if (chosenType === 'TD') {
      const requestedGroups = groupCount ? parseInt(groupCount, 10) : 1;
      const totalTd = stats.td.takenCount + requestedGroups;
      if (totalTd > 3) {
        const remaining = 3 - stats.td.takenCount;
        setErrorMessage(`⚠️ عذراً، لا يمكن طلب ${requestedGroups} أفواج أعمال موجهة (TD) لهذه المادة! الأفواج المتبقية المتاحة هي ${remaining > 0 ? remaining : 0} فقط من أصل 3.`);
        return;
      }
    }

    if (chosenType === 'TP') {
      const requestedGroups = groupCount ? parseInt(groupCount, 10) : 1;
      const totalTp = stats.tp.takenCount + requestedGroups;
      if (totalTp > 3) {
        const remaining = 3 - stats.tp.takenCount;
        setErrorMessage(`⚠️ عذراً، لا يمكن طلب ${requestedGroups} أفواج أعمال تطبيقية (TP) لهذه المادة! الأفواج المتبقية المتاحة هي ${remaining > 0 ? remaining : 0} فقط من أصل 3.`);
        return;
      }
    }

    // 5. First Wish Fundamental Rule for Chemistry Department
    if (department === 'chemistry') {
      const chemDrafts = draftWishes.filter(w => w.department === 'chemistry');
      const isFundamental = moduleName.includes('أساسية') || moduleName.includes('Fondamentale');
      
      const isFundAvailable = isAnyFundamentalChemistryOptionAvailable();
      
      if (isFundAvailable && chemDrafts.length === 0 && !isFundamental) {
        setErrorMessage('⚠️ عذراً، يجب تسجيل "مادة أساسية (Fondamentale)" كأول رغبة إجبارياً في قسم الكيمياء! بعد إدراجها يسمح النظام بإضافة الخمس مواد الأخرى المتنوعة.');
        return;
      }
    }

    // Add locally to draft
    const newDraft = {
      id: "draft_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
      teacher_name: teacherName.trim(),
      teacher_rank: teacherRank,
      teacher_email: teacherEmail.trim().toLowerCase(),
      department,
      department_label: DEPT_LABELS[department] || department,
      module_name: moduleName,
      year_level: yearLevel,
      lesson_types: [...lessonTypes],
      group_count: groupCount ? parseInt(groupCount, 10) : '',
      notes: notes.trim()
    };

    setDraftWishes([...draftWishes, newDraft]);

    // Reset module-specific values
    setModuleName('');
    setYearLevel('');
    setSelectedSemester('S1');
    setSelectedSpecialty('all');
    setLessonTypes([]);
    setGroupCount('');
    setNotes('');
  };

  // Remove wish from drafted list
  const handleRemoveDraftWish = (id: string) => {
    setDraftWishes(draftWishes.filter(w => w.id !== id));
  };

  // Send draft list to server
  const handleSubmitAllWishes = async () => {
    if (draftWishes.length === 0) return;
    setErrorMessage('');

    // Ensure they have exactly 6 wishes
    if (draftWishes.length !== 6) {
      setErrorMessage(`⚠️ عذراً، يجب تسجيل وإضافة 6 رغبات بيداغوجية بالضبط لإتمام إرسال الطلب (لديك حالياً ${draftWishes.length} رغبات). هذا أمر إجباري لكل أستاذ لضمان توزيع عادل ومكتمل للحصص بملفات الكلية!`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Concurrency Check directly before submission to avoid double booking
    try {
      setIsLoading(true);
      const resVal = await fetch('/api/wishes');
      if (resVal.ok) {
        const freshWishes = await resVal.json();
        setWishes(freshWishes);
        
        // Check slots of all drafted wishes
        for (const dw of draftWishes) {
          const stats = getModuleSlotStatusFromList(dw.module_name, freshWishes);
          const dwType = dw.lesson_types[0];
          
          if (dwType === 'Cours' && stats.cours.taken) {
            setErrorMessage(`⚠️ تعارض متزامن طارئ: تم حجز محاضرة مادة (${dw.module_name}) من طرف زميل آخر أثناء تحضيركم للاستمارة! يرجى مراجعة وتعديل رغباتك لإكمال عملية التقديم بنجاح.`);
            setIsLoading(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          if (dwType === 'TD') {
            const requestedGroups = dw.group_count ? Number(dw.group_count) : 1;
            const totalTd = stats.td.takenCount + requestedGroups;
            if (totalTd > 3) {
              setErrorMessage(`⚠️ تعارض متزامن طارئ: أفواج أعمال موجهة (TD) لمادة (${dw.module_name}) ممتلئة بالكامل الآن من طرف زملائكم (أقصى حد 3 أفواج). يرجى مراجعة وتعديل رغباتك.`);
              setIsLoading(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            }
          }
          if (dwType === 'TP') {
            const requestedGroups = dw.group_count ? Number(dw.group_count) : 1;
            const totalTp = stats.tp.takenCount + requestedGroups;
            if (totalTp > 3) {
              setErrorMessage(`⚠️ تعارض متزامن طارئ: أفواج أعمال تطبيقية (TP) لمادة (${dw.module_name}) ممتلئة بالكامل الآن من طرف زملائكم (أقصى حد 3 أفواج). يرجى مراجعة وتعديل رغباتك.`);
              setIsLoading(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            }
          }
        }
      }
    } catch (e) {
      console.warn("Skipping pre-flight concurrency checks, server status offline", e);
    } finally {
      setIsLoading(false);
    }

    // Specific validation requirement for Chemistry:
    // "يجب ان يختار كل استاذ مادة واحدة على الاقل او اكثر من مواد fondamentale اجباري والا لن يتم التسجيل كما انه يجب ان يختار مواد السداسي الاول ومواد السداسي الثاني"
    const hasChemistryWishes = draftWishes.some(w => w.department === 'chemistry');
    if (hasChemistryWishes) {
      const chemistryWishes = draftWishes.filter(w => w.department === 'chemistry');
      
      const hasFundamental = chemistryWishes.some(w => 
        w.module_name.includes('أساسية') || w.module_name.includes('Fondamentale')
      );
      const hasS1 = chemistryWishes.some(w => 
        w.module_name.includes('S1')
      );
      const hasS2 = chemistryWishes.some(w => 
        w.module_name.includes('S2')
      );

      const isFundAvailable = isAnyFundamentalChemistryOptionAvailable();

      if (isFundAvailable && !hasFundamental) {
        setErrorMessage('⚠️ عذراً، لا يمكن تسجيل وتأكيد الطلب للكيمياء: يجب اختيار مادة واحدة على الأقل أساسية (Fondamentale) إجبارياً لإرسال الرغبات!');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (!hasS1 || !hasS2) {
        setErrorMessage('⚠️ عذراً، لا يمكن تسجيل وتأكيد الطلب للكيمياء: يجب اختيار مادة واحدة على الأقل من السداسي الأول (S1) ومادة واحدة على الأقل من السداسي الثاني (S2) للتوازن البيداغوجي الإجباري!');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(draftWishes)
      });

      if (res.ok) {
        // Backup in local storage as safety measure
        try {
          const oldBackup = JSON.parse(localStorage.getItem(LOCAL_STORAGE_WISHES_BACKUP) || '[]');
          const updatedBackup = [...oldBackup, ...draftWishes];
          localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updatedBackup));
        } catch (e) {
          console.error("Local Wishes storage backup error", e);
        }

        setDraftWishes([]);
        setSubmitSuccess(true);
        fetchWishes();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setSubmitSuccess(false), 8000);
      } else {
        throw new Error("Server rejected or 404");
      }
    } catch (err) {
      console.warn("Using offline / localStorage fallback submission:", err);
      // Fallback offline submission to localStorage
      try {
        const oldBackup = JSON.parse(localStorage.getItem(LOCAL_STORAGE_WISHES_BACKUP) || '[]');
        const wishesWithMeta = draftWishes.map(wish => ({
          ...wish,
          id: wish.id || ("wish_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9)),
          createdAt: new Date().toISOString(),
          status: 'pending'
        }));
        const updatedBackup = [...oldBackup, ...wishesWithMeta];
        localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updatedBackup));
        setWishes(updatedBackup); // Crucial! Update the react state directly

        setDraftWishes([]);
        setSubmitSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setSubmitSuccess(false), 8000);
      } catch (e) {
        setErrorMessage('تعذر الاتصال بالخادم، وفشلت كتابة البيانات محلياً');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Admin: Delete wish permanently
  const handleDeleteWish = async (id: string) => {
    if (!window.confirm('هل أنت متأكد من حذف هذه الرغبة نهائياً؟')) return;
    try {
      const res = await fetch(`/api/wishes/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setWishes(wishes.filter(w => w.id !== id));
        // Sync to local storage
        try {
          const oldBackup = JSON.parse(localStorage.getItem(LOCAL_STORAGE_WISHES_BACKUP) || '[]');
          const updatedBackup = oldBackup.filter((w: any) => w.id !== id);
          localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updatedBackup));
        } catch(e) {}
      } else {
        throw new Error("Server failed on delete");
      }
    } catch (err) {
      console.warn("Using offline fallback for wish deletion:", err);
      const updated = wishes.filter(w => w.id !== id);
      setWishes(updated);
      try {
        localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updated));
      } catch (e) {}
    }
  };

  // Admin: Save updated wish details
  const handleUpdateWishDetails = async () => {
    if (!editingWish) return;
    try {
      setIsLoading(true);
      const res = await fetch(`/api/wishes/${editingWish.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...editingWish,
          updatedAt: new Date().toISOString()
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.wish) {
          const updatedWishes = wishes.map(w => w.id === editingWish.id ? data.wish : w);
          setWishes(updatedWishes);
          try {
            localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updatedWishes));
          } catch (e) {}
          setEditingWish(null);
        }
      } else {
        throw new Error("Server failed to update");
      }
    } catch (err) {
      console.warn("Using offline fallback for wish update:", err);
      const updatedWishes = wishes.map(w => w.id === editingWish.id ? { ...w, ...editingWish } : w);
      setWishes(updatedWishes);
      try {
        localStorage.setItem(LOCAL_STORAGE_WISHES_BACKUP, JSON.stringify(updatedWishes));
      } catch (e) {}
      setEditingWish(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Styled XLS Excel Generation
  const exportWishesToCSV = (filter: string) => {
    let targetWishes = wishes;
    if (filter !== 'all') {
      targetWishes = wishes.filter(w => w.department === filter);
    }

    if (targetWishes.length === 0) {
      alert('لا توجد رغبات بيداغوجية لتصديرها حالياً');
      return;
    }

    const deptNormalName = filter === 'all' ? 'جميع الأقسام' : (DEPT_LABELS[filter] || filter);
    const dateStr = new Date().toLocaleDateString('ar-DZ').replace(/\//g, '-');
    const timeStr = new Date().toLocaleTimeString('ar-DZ');

    // Excel HTML Table with rich styling
    const excelTemplate = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>الرغبات البيداغوجية</x:Name>
                <x:WorksheetOptions>
                  <x:DisplayGridlines/>
                </x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <meta http-equiv="content-type" content="text/html; charset=UTF-8"/>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            direction: rtl;
            background-color: #ffffff;
          }
          table {
            border-collapse: collapse;
            width: 100%;
            margin-top: 10px;
          }
          th, td {
            border: 1px solid #cbd5e1;
            padding: 12px 10px;
            text-align: center;
            font-size: 12px;
            color: #334155;
          }
          th {
            background-color: #003366;
            color: #ffffff;
            font-size: 13px;
            font-weight: bold;
            border: 1px solid #002244;
          }
          .title-row {
            background-color: #0c4a6e;
            color: #ffffff;
            font-size: 18px;
            font-weight: bold;
            height: 55px;
            text-align: center;
          }
          .subtitle-row {
            background-color: #f1f5f9;
            color: #0f172a;
            font-size: 12px;
            font-weight: bold;
            height: 35px;
          }
          .meta-label {
            font-weight: bold;
            color: #0d9488;
          }
          .zebra-item {
            background-color: #f8fafc;
          }
          .status-pending {
            color: #b45309;
            font-weight: bold;
          }
          .status-accepted {
            color: #15803d;
            font-weight: bold;
          }
          .status-rejected {
            color: #b91c1c;
            font-weight: bold;
          }
          .bold-text {
            font-weight: bold;
          }
          .badge-blue {
            background-color: #eff6ff;
            color: #1e40af;
            font-weight: bold;
          }
        </style>
      </head>
      <body dir="rtl">
        <table>
          <!-- Brand Header -->
          <tr>
            <td colspan="12" class="title-row" style="vertical-align: middle;">
              جامعة قاصدي مرباح ورقلة - كلية الرياضيات وعلوم المادة
            </td>
          </tr>
          <tr>
            <td colspan="12" class="subtitle-row" style="vertical-align: middle; text-align: center; font-size: 14px;">
              <b>الملف الرقمي للرغبات البيداغوجية والتدريسية للأساتذة - الموسم الجامعي: 2024/2025</b>
            </td>
          </tr>
          <tr>
            <td colspan="4" style="text-align: right; background-color: #f8fafc;">
              <span class="meta-label">القسم المستهدف:</span> <b>${deptNormalName}</b>
            </td>
            <td colspan="4" style="text-align: center; background-color: #f8fafc;">
              <span class="meta-label">إجمالي الطلبات المدرجة:</span> <b>${targetWishes.length} طلب</b>
            </td>
            <td colspan="4" style="text-align: left; background-color: #f8fafc;">
              <span class="meta-label">تاريخ التصدير:</span> <b>${dateStr} (على الساعة ${timeStr})</b>
            </td>
          </tr>
          
          <!-- Empty Spacer Row -->
          <tr style="height: 15px;"><td colspan="12" style="border: none; background-color: #ffffff;"></td></tr>

          <!-- Table Headers -->
          <tr>
            <th style="width: 5%;">#</th>
            <th style="width: 15%;">الاسم الكامل للأستاذ</th>
            <th style="width: 10%;">الرتبة العلمية</th>
            <th style="width: 15%;">البريد الإلكتروني</th>
            <th style="width: 12%;">القسم المستهدف</th>
            <th style="width: 15%;">المادة التدريسية المقترحة</th>
            <th style="width: 10%;">المستوى الدراسي</th>
            <th style="width: 8%;">نوع الحصة</th>
            <th style="width: 8%;">عدد الأفواج المفضلة</th>
            <th style="width: 10%;">حالة الطلب</th>
            <th style="width: 12%;">تاريخ تقديم الرغبة</th>
            <th style="width: 15%;">ملاحظات الأستاذ بخصوص الرغبة</th>
          </tr>

          <!-- Data Rows -->
          ${targetWishes.map((w, index) => {
            const isEven = index % 2 === 1;
            const rowClass = isEven ? 'class="zebra-item"' : '';
            
            let statusHtml = '';
            const status = w.status || 'pending';
            if (status === 'accepted') {
              statusHtml = '<span class="status-accepted">🔴 مقبول</span>';
            } else if (status === 'rejected') {
              statusHtml = '<span class="status-rejected">❌ مرفوض</span>';
            } else {
              statusHtml = '<span class="status-pending">⏳ قيد المراجعة</span>';
            }

            let typeLabel = '';
            const types = w.lesson_types || [];
            if (types.includes('Cours')) typeLabel = '📖 محاضرة';
            else if (types.includes('TD')) typeLabel = '✏️ أعمال موجهة';
            else if (types.includes('TP')) typeLabel = '🔬 أعمال تطبيقية';
            else typeLabel = types.join(' + ') || '-';

            return `
              <tr ${rowClass}>
                <td style="font-weight: bold;">${index + 1}</td>
                <td class="bold-text" style="color: #0f172a; text-align: right;">${w.teacher_name}</td>
                <td>${w.teacher_rank}</td>
                <td style="font-family: monospace; font-size: 11px;">${w.teacher_email}</td>
                <td class="badge-blue">${w.department_label}</td>
                <td class="bold-text" style="color: #003366; text-align: right;">${w.module_name}</td>
                <td><b>${w.year_level}</b></td>
                <td style="font-weight: bold;">${typeLabel}</td>
                <td style="font-weight: bold; font-size: 13px; color: #0d9488;">${w.group_count || '-'}</td>
                <td>${statusHtml}</td>
                <td style="font-size: 11px; color: #64748b;">${new Date(w.createdAt).toLocaleString('ar-DZ')}</td>
                <td style="font-style: italic; color: #475569; text-align: right; font-size: 11px;">${w.notes || 'لا يوجد'}</td>
              </tr>
            `;
          }).join('')}
        </table>
      </body>
      </html>
    `;

    const blob = new Blob(['\uFEFF' + excelTemplate], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `التقرير_الرقمي_الرغبات_البيداغوجية_${filter === 'all' ? 'كامل_الكلية' : filter}_${dateStr}.xls`;
    link.click();
    URL.revokeObjectURL(url);

    // Dynamic Cloud sync to Google Sheets & direct email dispatch to the department head
    if (adminUser) {
      fetch('/api/admin/sync-wishes-sheets', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminUser,
          wishesData: targetWishes
        })
      })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setNotificationToast({
            show: true,
            teacherName: adminUser.name,
            teacherEmail: adminUser.email,
            subject: data.emailDetails.subject,
            body: data.emailDetails.body
          });
          fetchEmails();
        }
      })
      .catch((err) => {
        console.error("Failed to sync to Google Sheets and notify department head:", err);
      });
    }
  };

  // Visible wishes list based on admin restriction (Isolate departments)
  const visibleWishes = (adminUser && adminUser.dept !== 'all') 
    ? wishes.filter(w => w.department === adminUser.dept) 
    : wishes;

  // Stats & Filters Counters
  const filteredWishes = visibleWishes.filter(w => {
    // 1. Department filter
    if (adminFilterDept !== 'all' && w.department !== adminFilterDept) return false;
    
    // 2. Status filter
    const statusVal = w.status || 'pending';
    if (adminFilterStatus !== 'all' && statusVal !== adminFilterStatus) return false;
    
    // 3. Text Search term
    if (adminSearchTerm.trim()) {
      const q = adminSearchTerm.toLowerCase();
      const nameMatch = w.teacher_name ? w.teacher_name.toLowerCase().includes(q) : false;
      const emailMatch = w.teacher_email ? w.teacher_email.toLowerCase().includes(q) : false;
      const moduleMatch = w.module_name ? w.module_name.toLowerCase().includes(q) : false;
      const notesMatch = w.notes ? w.notes.toLowerCase().includes(q) : false;
      return nameMatch || emailMatch || moduleMatch || notesMatch;
    }
    
    return true;
  });

  const totalSubmissions = visibleWishes.length;
  const uniqueTeachers = new Set(visibleWishes.map(w => w.teacher_email)).size;
  const uniqueModules = new Set(visibleWishes.map(w => w.module_name)).size;
  const activeDepts = new Set(visibleWishes.map(w => w.department)).size;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16 font-sans antialiased" style={{ direction: 'rtl' }}>
      
      {/* HEADER BANNER */}
      <header className="bg-slate-900 text-white py-5 px-4 md:px-8 shadow-xl sticky top-0 z-40 border-b border-slate-800/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-1 px-2.5 bg-white rounded-2xl border border-slate-700/55 shadow-md shrink-0 flex items-center justify-center transition-transform hover:scale-105 duration-300">
              <img 
                src={logoUrl} 
                alt="شعار جامعة قاصدي مرباح ورقلة" 
                className="h-14 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black tracking-tight leading-tight text-white flex items-center gap-2">
                <span>جامعة قاصدي مرباح - ورقلة</span>
                <span className="text-[10px] bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded-full font-bold">الكلية الرقمية</span>
              </h1>
              <p className="text-xs md:text-sm font-medium text-slate-300/90 mt-1">
                كلية الرياضيات وعلوم المادة &bull; الاستمارة الرقمية للرغبات البيداغوجية والتدريسية للأساتذة
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isAdminMode ? (
              <button 
                onClick={() => {
                  setIsAdminMode(true);
                  handleTeacherLogout();
                }}
                className="px-4.5 py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-200 rounded-xl border border-indigo-500/30 text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 shadow-sm hover:border-indigo-400/40"
              >
                <Lock className="h-3.5 w-3.5 text-indigo-400" /> الإدارة ورؤساء الأقسام (دخول)
              </button>
            ) : (
              <button 
                onClick={() => {
                  setIsAdminMode(false);
                  handleAdminLogout();
                }}
                className="px-4.5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/25 text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                🎓 استمارة الأساتذة
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-8">

        {/* 1. TEACHER VIEW */}
        {!isAdminMode && (
          <div>
            {/* SUCCESS BANNER */}
            {submitSuccess && (
              <div className="mb-6 p-6 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-4 shadow-sm animate-fade-in text-emerald-900 leading-relaxed">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 shrink-0" />
                <div>
                  <h3 className="text-base font-bold text-emerald-800">تم حفظ وتأكيد الرغبات البيداغوجية بنجاح!</h3>
                  <p className="text-xs md:text-sm mt-1 text-emerald-700">
                    تمت معالجة بيانات الاستمارة بنجاح، وتوثيق بطاقتكم التدريسية. تهدف المنصة إلى تيسير توزيع الحصص لضمان موازنة عادلة وتوافق كامل باللجنات البيداغوجية التابعة للكلية بمتجرها المعتمد.
                  </p>
                </div>
              </div>
            )}

            {/* NOT LOGGED IN INSTRUCTOR */}
            {!isTeacherLoggedIn ? (
              <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-8 md:p-10 max-w-md mx-auto relative overflow-hidden mt-12 transition-all hover:shadow-2xl duration-300">
                <div className="absolute top-0 right-0 left-0 h-2 bg-gradient-to-r from-teal-600 via-emerald-600 to-indigo-600"></div>
                
                <div className="w-16 h-16 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl border border-slate-200 shadow-sm transition-transform hover:rotate-6 duration-300">
                  🎓
                </div>

                <h2 className="text-xl md:text-2xl font-extrabold text-center text-slate-900 tracking-tight">تسجيل دخول الأساتذة</h2>
                <p className="text-xs text-center text-slate-500 mt-2.5 mb-8 font-medium leading-relaxed">
                  يرجى ملء الهوية المهنية للدخول وبدء إضافة رغبات المواد والحصص المفضلة للمساقات والمحاضرات للقسم.
                </p>

                <form onSubmit={handleTeacherLogin} className="space-y-5">
                  {loginError && (
                    <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-600 font-bold flex items-center gap-2.5 animate-bounce">
                      <AlertCircle className="h-4 w-4 shrink-0" /> {loginError}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                      <Mail className="h-4 w-4 text-slate-500" /> البريد الإلكتروني المهني للأستاذ <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="email" 
                      value={teacherEmail}
                      onChange={(e) => setTeacherEmail(e.target.value)}
                      placeholder="username@univ-ouargla.dz"
                      className="w-full py-3 px-4 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 transition-all text-left bg-slate-50 shadow-inner hover:bg-slate-50/50"
                      style={{ direction: 'ltr' }}
                    />
                    <p className="text-[10px] text-slate-400 font-bold">مثال: hocine.bensenouci@univ-ouargla.dz</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                      <User className="h-4 w-4 text-slate-500" /> الاسم واللقب بالكامل <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                      placeholder="أكتب الاسم واللقب الكامل (مثال: د. سعيدي مختار)"
                      className="w-full py-3 px-4 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 transition-all bg-slate-50 shadow-inner hover:bg-slate-50/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                      <Briefcase className="h-4 w-4 text-slate-500" /> الرتبة العلمية الحالية <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={teacherRank}
                      onChange={(e) => setTeacherRank(e.target.value)}
                      className="w-full py-3 px-4 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 transition-all bg-white shadow-sm cursor-pointer"
                    >
                      <option value="">-- اختر رتبتك العلمية --</option>
                      {TEACHER_RANKS.map(rank => (
                        <option key={rank} value={rank}>{rank}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-black shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer mt-6 flex items-center justify-center gap-2"
                  >
                    <span>دخول المنصة وتسجيل الرغبات</span>
                    <span className="text-base">&larr;</span>
                  </button>
                </form>
              </div>
            ) : (
              /* LOGGED IN INSTRUCTOR - FORM MAIN */
              <div className="space-y-6">
                
                {/* ACTIVE USER BANNER */}
                <div className="bg-slate-900 text-white rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-lg border border-slate-800 animate-fade-in">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white font-extrabold text-xl shadow-md transform rotate-3">
                      {teacherName[0] || 'A'}
                    </div>
                    <div>
                      <h4 className="text-base font-black text-white flex flex-wrap items-center gap-2">
                        <span>{teacherName}</span>
                        <span className="text-[10px] py-1 px-2.5 bg-slate-800 text-teal-400 font-extrabold rounded-full border border-slate-700">
                          {teacherRank}
                        </span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-slate-500" /> <span className="font-mono">{teacherEmail}</span>
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={handleTeacherLogout}
                    className="px-4 py-2 text-rose-400 hover:bg-rose-500/10 rounded-xl text-xs font-black border border-rose-500/20 transition-all flex items-center gap-1.5 cursor-pointer hover:border-rose-500/40"
                  >
                    <LogOut className="h-3.5 w-3.5" /> تسجيل الخروج
                  </button>
                </div>

                {/* FORM BLOCK WITH FLOATING FIELDS */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-md">
                  <div className="flex items-center justify-between pb-5 border-b border-slate-100 flex-wrap gap-3">
                    <h3 className="text-base md:text-lg font-black text-slate-900 flex items-center gap-2.5">
                      <Building className="h-5.5 w-5.5 text-teal-600" /> صياغة وإضافة رغبة تدريسية بيداغوجية
                    </h3>
                    <button 
                      type="button" 
                      onClick={() => fetchWishes()}
                      className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-850 py-2 px-4 rounded-full border border-slate-200 transition-all font-extrabold flex items-center gap-2 cursor-pointer shadow-sm active:scale-[0.98]"
                      title="مزامنة فورية ودقيقة لتحديث تفضيلات الزملاء وتجنب التداخل"
                    >
                      <span>🔄 تحديث البيانات اللحظي</span>
                    </button>
                  </div>

                  {/* GENERAL 6 WISHES MANDATORY BANNER */}
                  <div className="mt-4 p-4.5 bg-indigo-50/70 border border-indigo-155 rounded-2xl flex flex-col gap-2 text-right">
                    <div className="flex items-center gap-2 text-indigo-900 font-extrabold text-xs">
                      <span className="text-sm">📌</span> نظام رغبات الحصص الإجباري (6 حصص بالضبط):
                    </div>
                    <p className="text-slate-700 leading-relaxed text-[11px] font-bold">
                      بموجب النظم البيداغوجية للكلية، <b>يجب على كل أستاذ تحديد وإرسال 6 رغبات بيداغوجية بالضبط</b> (لا أكثر ولا أقل).
                      عند وصول رغباتك لـ 6 حصص، لن يسمح لك النظام بمتابعة الإضافة بل يجب عليك إرسال رغباتك للإدارة؛ كما لن تُقبل الاستمارات بأقل من 6 رغبات لضمان توازن التوزيع.
                    </p>
                  </div>

                  {department === 'chemistry' && (() => {
                    const isFundAvailable = isAnyFundamentalChemistryOptionAvailable();
                    return (
                      <div className={`mt-4 p-4 rounded-2xl border text-right space-y-1.5 ${
                        isFundAvailable 
                          ? 'bg-amber-50/70 border-amber-200 text-amber-900 border' 
                          : 'bg-emerald-50 border-emerald-250 text-emerald-950 border-2 shadow-sm'
                      }`}>
                        <div className="flex items-center gap-2 font-black text-xs">
                          <span>{isFundAvailable ? '🧪' : '✅'}</span>
                          <span>حالة شرط المادة الأساسية (Fondamentale) لقسم الكيمياء:</span>
                        </div>
                        <p className="text-[11px] leading-relaxed font-bold">
                          {isFundAvailable ? (
                            <span>يُشترط تسجيل مادة واحدة أساسية (Fondamentale) على الأقل ضمن قائمة رغباتك لتفعيل إمكانية تأكيد الإرسال بنجاح.</span>
                          ) : (
                            <span>🚨 <b>إعفاء بيداغوجي نشط:</b> نظراً لاستنفاذ وامتلاء كافة الحصص لجميع المواد الأساسية المتاحة بالقسم من طرف زملائكم مسبقاً، <b>تم إعفاؤكم تلقائياً من شرط اختيار مادة أساسية</b>! يمكنك الآن ملء الاستمارة بحرية كاملة من المواد المتوفرة الأخرى وتأكيد الإرسال.</span>
                          )}
                        </p>
                      </div>
                    );
                  })()}

                  {errorMessage && (
                    <div className="mt-4 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-bold flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" /> {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                    
                    {/* DEPARTMENT */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        القسم / التخصص المستهدف <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={department}
                        onChange={(e) => {
                          setDepartment(e.target.value);
                          setYearLevel('');
                          setModuleName('');
                          setSelectedSpecialty('all');
                        }}
                        className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 bg-white"
                      >
                        <option value="">-- اختر القسم --</option>
                        {Object.entries(DEPT_LABELS).map(([key, label]) => (
                          <option key={key} value={key}>{label}</option>
                        ))}
                      </select>
                      {department === 'chemistry' && (
                        <div className="p-3.5 bg-teal-50 border border-teal-200 rounded-xl text-[11px] text-teal-850 mt-2 space-y-2 text-right">
                          <p className="font-extrabold text-teal-900 flex items-center gap-1">
                            <span>🔬</span> قانون بيداغوجي إلزامي لقسم الكيمياء:
                          </p>
                          <ul className="list-disc list-inside space-y-1 text-slate-700 font-bold leading-relaxed">
                            <li>يشترط أن تكون <b>الرغبة الأولى المضافة هي مادة أساسية (Fondamentale)</b> إجبارياً؛ وعند إدراجها يسمح النظام بإضافة الحصص الخمس المتبقية.</li>
                            <li>يجب وإجباري تحديد <b>6 رغبات بالضبط</b> لتأكيد الطلب.</li>
                            <li>التوازن البيداغوجي: مادة واحدة على الأقل من السداسي الأول (S1) ومادة واحدة على الأقل من السداسي الثاني (S2).</li>
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* YEAR LEVEL */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        السنة التدريسية / المستوى المستهدف <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={yearLevel}
                        onChange={(e) => {
                          const chosenLevel = e.target.value;
                          setYearLevel(chosenLevel);
                          setModuleName('');
                          setSelectedSpecialty('all');
                        }}
                        disabled={!department}
                        className="w-full py-2.5 px-3.5 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-100 bg-white disabled:bg-slate-50 disabled:text-slate-400"
                      >
                        <option value="">
                          {department ? '-- اختر السنة التدريسية / المستوى --' : '-- اختر القسم أولاً --'}
                        </option>
                        <option value="ليسانس سنة أولى L1">ليسانس سنة أولى L1</option>
                        <option value="ليسانس سنة ثانية L2">ليسانس سنة ثانية L2</option>
                        {department !== 'common' && (
                          <>
                            <option value="ليسانس سنة ثالثة L3">ليسانس سنة ثالثة L3</option>
                            <option value="ماستر سنة أولى M1">ماستر سنة أولى M1</option>
                            <option value="ماستر سنة ثانية M2">ماستر سنة ثانية M2</option>
                          </>
                        )}
                      </select>
                      <p className="text-[10px] text-teal-600 font-medium">💡 يجب تحديد السنة الدراسية/المستوى أولاً لعرض وتصفية المواد الخاصة بها.</p>
                    </div>

                    {/* SPECIALTY (Visible only for Chemistry Master Levels) */}
                    {department === 'chemistry' && (yearLevel.includes('ماستر') || yearLevel.includes('M1') || yearLevel.includes('M2')) && (
                      <div className="space-y-1 md:col-span-2">
                        <label className="text-xs font-bold text-slate-800 block flex items-center gap-1">
                          <span>🎓</span> التخصص الدراسي المستهدف (ماستر كيمياء) <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={selectedSpecialty}
                          onChange={(e) => {
                            setSelectedSpecialty(e.target.value);
                            setModuleName('');
                          }}
                          className="w-full py-2.5 px-3.5 border border-teal-300 rounded-xl text-sm font-bold bg-teal-50/30 text-teal-950 focus:ring-2 focus:ring-teal-100 focus:border-teal-500"
                        >
                          {Object.entries(CHEMISTRY_SPECIALTIES).map(([key, label]) => (
                            <option key={key} value={key}>{label}</option>
                          ))}
                        </select>
                        <p className="text-[10px] text-teal-600 font-medium">✨ سيقوم النظام تلقائياً بتصفية المواد لعرض المواد الخاصة بالتخصص المحدد فقط.</p>
                      </div>
                    )}

                    {/* SEMESTER FILTER */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        تصفية السداسي المستهدف <span className="text-rose-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSemester('S1');
                            setModuleName('');
                          }}
                          className={`py-2 text-xs font-black rounded-lg transition-all text-center cursor-pointer ${
                            selectedSemester === 'S1'
                              ? 'bg-teal-600 text-white shadow-sm'
                              : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200'
                          }`}
                        >
                          السداسي الأول (1)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSemester('S2');
                            setModuleName('');
                          }}
                          className={`py-2 text-xs font-black rounded-lg transition-all text-center cursor-pointer ${
                            selectedSemester === 'S2'
                              ? 'bg-teal-600 text-white shadow-sm'
                              : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200'
                          }`}
                        >
                          السداسي الثاني (2)
                        </button>
                      </div>
                      <p className="text-[10px] text-slate-400">اختر السداسي الأول أو الثاني لتصفية قائمة المواد تلقائياً.</p>
                    </div>

                    {/* MODULE */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        المادة التدريسية المقترحة <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={moduleName}
                        onChange={(e) => {
                          setModuleName(e.target.value);
                        }}
                        disabled={!department || !yearLevel}
                        className="w-full py-3 px-4 border border-slate-200 rounded-xl text-sm font-bold focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 transition-all bg-white disabled:bg-slate-100 disabled:text-slate-400 cursor-pointer shadow-sm"
                      >
                        <option value="">
                          {!department 
                            ? '⚠️ الرجاء اختيار القسم أولاً' 
                            : !yearLevel 
                              ? '⚠️ الرجاء اختيار السنة التدريسية أولاً' 
                              : '-- اختر المادة --'}
                        </option>
                        {department && yearLevel && getFilteredModulesList(department, yearLevel, selectedSemester, selectedSpecialty).map(mod => {
                          const { cleanName, specialty } = parseModuleSpecialtyAndName(mod);
                          const specialtyName = specialty ? `[${specialty.split(' (')[0]}] ` : '';
                          
                          // Count pre-existing requests across other professors (excluding current teacher)
                          const peerRequests = wishes.filter(w => 
                            w.module_name === mod && 
                            w.teacher_email.toLowerCase() !== teacherEmail.trim().toLowerCase()
                          );
                          const peerRequestsCount = peerRequests.length;
                          const collisionLabel = peerRequestsCount > 0 
                            ? ` ⚠️ [مطلوبة مسبقاً من طرف ${peerRequestsCount} زملاء]`
                            : '';

                          return (
                            <option key={mod} value={mod}>{specialtyName}{cleanName}{collisionLabel}</option>
                          );
                        })}
                      </select>

                      {/* COLLISION ALERT CONTAINER */}
                      {moduleName && (() => {
                        const peersForSelectedMod = wishes.filter(w => 
                          w.module_name === moduleName && 
                          w.teacher_email.toLowerCase() !== teacherEmail.trim().toLowerCase()
                        );
                        if (peersForSelectedMod.length === 0) return null;
                        return (
                          <div className="mt-3.5 p-4 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-2 text-right">
                            <p className="text-xs text-amber-950 font-black flex items-center gap-1.5">
                              <span>⚠️ تنبيه تداخل الرغبات ببن الزملاء:</span>
                              <span className="text-[11px] font-bold">هذه المادة التدريسية مسجلة مسبقاً من طرف زملائكم بالكلية:</span>
                            </p>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {peersForSelectedMod.map((p, idx) => (
                                <span key={p.id || idx} className="text-[10px] bg-white border border-amber-300 text-amber-900 px-3 py-1 rounded-xl font-extrabold shadow-sm">
                                  👤 {p.teacher_name} ({p.teacher_rank}) &bull; الحصة: {p.lesson_types?.map(t => t === 'Cours' ? 'محاضرة' : t === 'TD' ? 'أعمال موجهة' : 'أعمال تطبيقية').join('/')}
                                </span>
                              ))}
                            </div>
                            <p className="text-[10px] text-slate-500 font-bold leading-relaxed mt-1">
                              💡 يمكنك إضافتها بشكل طبيعي في رغباتك إذا كانت الأفواج متعددة أو كنتم تقسمون المحاضرة والتطبيقي. سيقوم رئيس القسم بالبث العادل والإنصاف البيداغوجي لضمان راحة الجميع.
                            </p>
                          </div>
                        );
                      })()}

                      {/* LIVE SLOTS & CAPACITY DASHBOARD */}
                      {moduleName && (() => {
                        const stats = getModuleSlotStatus(moduleName);
                        return (
                          <div className="mt-3.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 text-right">
                            <p className="text-xs font-black text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                              <span>📊 تفاصيل الشواغر والأفواج السارية للمادة المحددة:</span>
                            </p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              {/* Cours Status */}
                              <div className={`p-3 rounded-xl border text-xs flex flex-col justify-between ${
                                stats.cours.taken 
                                  ? 'bg-rose-50/50 border-rose-200 text-rose-950' 
                                  : 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                              }`}>
                                <div className="font-bold flex items-center justify-between">
                                  <span>📖 محاضرة (Cours)</span>
                                  <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-black ${stats.cours.taken ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                    {stats.cours.taken ? 'محجوزة 🔴' : 'شاغرة 🟢'}
                                  </span>
                                </div>
                                <div className="text-[10px] mt-1.5 text-slate-500 font-medium">
                                  {stats.cours.taken ? `👤 الأستاذ: ${stats.cours.holder?.name}` : 'متاح للتسجيل (1/1)'}
                                </div>
                              </div>

                              {/* TD Status */}
                              <div className={`p-3 rounded-xl border text-xs flex flex-col justify-between ${
                                stats.td.isFull 
                                  ? 'bg-rose-50/50 border-rose-200 text-rose-950' 
                                  : 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                              }`}>
                                <div className="font-bold flex items-center justify-between">
                                  <span>✏️ أعمال موجهة (TD)</span>
                                  <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-black ${stats.td.isFull ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                    {stats.td.isFull ? 'ممتلئ 🔴' : `${3 - stats.td.takenCount} أفواج متاحة 🟢`}
                                  </span>
                                </div>
                                <div className="text-[10px] mt-1.5 text-slate-500 font-medium">
                                  الأفواج المحجوزة: <strong className="text-slate-800 font-bold">{stats.td.takenCount}</strong> من أصل <strong className="text-slate-800 font-bold">3</strong>
                                </div>
                              </div>

                              {/* TP Status */}
                              <div className={`p-3 rounded-xl border text-xs flex flex-col justify-between ${
                                stats.tp.isFull 
                                  ? 'bg-rose-50/50 border-rose-200 text-rose-950' 
                                  : 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                              }`}>
                                <div className="font-bold flex items-center justify-between">
                                  <span>🔬 أعمال تطبيقية (TP)</span>
                                  <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-black ${stats.tp.isFull ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                    {stats.tp.isFull ? 'ممتلئ 🔴' : `${3 - stats.tp.takenCount} أفواج متاحة 🟢`}
                                  </span>
                                </div>
                                <div className="text-[10px] mt-1.5 text-slate-500 font-medium">
                                  الأفواج المحجوزة: <strong className="text-slate-800 font-bold">{stats.tp.takenCount}</strong> من أصل <strong className="text-slate-800 font-bold">3</strong>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })()}

                      {department && yearLevel && getFilteredModulesList(department, yearLevel, selectedSemester, selectedSpecialty).length === 0 && (
                        <p className="text-[10px] text-rose-500 mt-1 font-bold">⚠️ لا توجد مواد متوفرة للتصفية المحددة في هذه السنة.</p>
                      )}
                      <p className="text-[10px] text-slate-400">تظهر المواد المتوافقة مع السنة والسداسي والتخصص المكتوب في الخيارات.</p>
                    </div>

                  </div>

                  {/* CHECKBOX LESSON TYPES */}
                  <div className="mt-6 space-y-2.5">
                    <label className="text-xs font-black text-slate-850 block">
                      نوع الحصص المطلوبة للمادة <span className="text-slate-400 font-bold">(يُسمح باختيار حصة واحدة فقط من الخيارات)</span> <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {[
                        { key: 'Cours', label: '📖 محاضرة (Cours)' },
                        { key: 'TD', label: '✏️ أعمال موجهة (TD)' },
                        { key: 'TP', label: '🔬 أعمال تطبيقية (TP)' }
                      ].map(type => {
                        const isSelected = lessonTypes.includes(type.key);
                        return (
                          <button
                            key={type.key}
                            type="button"
                            onClick={() => handleToggleLessonType(type.key)}
                            className={`flex-1 min-w-[130px] py-3.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                              isSelected 
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-sm font-black ring-2 ring-teal-500/10'
                                : 'bg-slate-50 border-slate-200/80 text-slate-700 hover:bg-slate-100/70 hover:border-slate-300'
                            }`}
                          >
                            <span className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center text-[10px] shrink-0 ${
                              isSelected ? 'bg-teal-600 border-teal-600 text-white shadow-sm' : 'border-slate-350 bg-white'
                            }`}>
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[4]" />}
                            </span>
                            <span>{type.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* NOTES */}
                  <div className="mt-6 space-y-2">
                    <label className="text-xs font-black text-slate-800 block">
                      ملاحظات أو قيود للقسم بخصوص التوزيع التدريسي (اختياري)
                    </label>
                    <input 
                      type="text" 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="أكتب أي ملاحظات أخرى مثل مرافقة المخبر أو تفضيل حصص التوقيت..."
                      className="w-full py-3 px-4 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 transition-all text-right bg-slate-50 shadow-inner"
                    />
                  </div>

                  {/* BUTTON ACTION: DRAFT ADDTION */}
                  <div className="mt-8 flex justify-end">
                    {draftWishes.length >= 6 ? (
                      <button 
                        type="button"
                        onClick={handleSubmitAllWishes}
                        className="px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-95 text-white rounded-xl text-sm font-black shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <Send className="h-4 w-4" /> تأكيد الرغبات الـ 6 وإرسالها للإدارة الآن 📥
                      </button>
                    ) : (
                      <button 
                        type="button"
                        onClick={handleAddWishToDraft}
                        className="px-6 py-3 bg-slate-900 text-white rounded-xl text-xs sm:text-sm font-black shadow-md hover:bg-slate-800 active:scale-[0.99] hover:scale-[1.01] transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <Plus className="h-4 w-4 text-emerald-400" /> إضافة المادة الحالية للمسودة ({draftWishes.length} / 6)
                      </button>
                    )}
                  </div>
                </div>

                {/* CURRENT DRAFT COMPILATION LIST */}
                {draftWishes.length > 0 && (
                  <div className="bg-amber-50/50 border border-amber-200/50 rounded-3xl p-6 shadow-sm">
                    <h3 className="text-base font-extrabold text-amber-900 pb-3 border-b border-amber-200/60 flex items-center gap-2 justify-between">
                      <span className="flex items-center gap-2">
                        <Layers className="h-5 w-5 text-amber-700" /> قائمة الرغبات البيداغوجية قيد الصياغة
                      </span>
                      <span className="text-xs bg-amber-100 text-amber-800 font-black px-2.5 py-1 rounded-full border border-amber-250">
                        {draftWishes.length} {draftWishes.length === 1 ? 'رغبة واحدة' : 'رغبات'}
                      </span>
                    </h3>

                    <div className="space-y-3 mt-4">
                      {draftWishes.map((w, index) => {
                        const { cleanName, specialty } = parseModuleSpecialtyAndName(w.module_name);
                        return (
                          <div key={w.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-sm">
                            <div>
                              <span className="text-[10px] uppercase font-black tracking-wide text-slate-400">
                                الرغبة الرقم #{index + 1}
                              </span>
                              <h4 className="text-sm font-extrabold text-[#003366] mt-1 flex flex-wrap items-center gap-1.5">
                                <span>{cleanName}</span> 
                                <span className="text-xs font-bold text-slate-500">
                                  ({w.year_level})
                                </span>
                                {specialty && (
                                  <span className="bg-teal-50 text-teal-850 hover:bg-teal-100 px-2.5 py-0.5 rounded-full text-[10px] font-black border border-teal-200">
                                    🎓 {specialty.split(' (')[0]}
                                  </span>
                                )}
                                {(w.module_name.includes('أساسية') || w.module_name.includes('Fondamentale')) && (
                                  <span className="bg-emerald-100 text-emerald-850 px-2 py-0.5 rounded-full text-[10px] font-black border border-emerald-300">
                                    🛡️ أساسية (Fond)
                                  </span>
                                )}
                                  <span className="bg-sky-100 text-sky-850 px-2 py-0.5 rounded-full text-[10px] font-black border border-sky-300">
                                    ❄️ سداسي 1
                                  </span>
                                )}
                                {w.module_name.includes('S2') && (
                                  <span className="bg-amber-100 text-amber-850 px-2 py-0.5 rounded-full text-[10px] font-black border border-amber-300">
                                    ☀️ سداسي 2
                                  </span>
                                )}
                              </h4>
                              <div className="flex flex-wrap gap-2 mt-2 items-center text-xs text-slate-500">
                                <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                                  {w.department_label}
                                </span>
                                <span>&bull;</span>
                                <div className="flex gap-1">
                                  {w.lesson_types.map((t: string) => (
                                    <span key={t} className={`px-1.5 py-0.5 rounded-md font-extrabold text-[10px] ${
                                      t === 'Cours' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                                      t === 'TD' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                      'bg-amber-50 text-amber-800 border border-amber-200'
                                    }`}>
                                      {t === 'Cours' ? 'محاضرة' : t === 'TD' ? 'أعمال موجهة' : 'أعمال تطبيقية'}
                                    </span>
                                  ))}
                                </div>
                                {w.group_count && (
                                  <>
                                    <span>&bull;</span>
                                    <span>عدد المجموعات: <b>{w.group_count}</b></span>
                                  </>
                                )}
                                {w.notes && (
                                  <>
                                    <span>&bull;</span>
                                    <span className="truncate max-w-[200px]" title={w.notes}>ملاحظة: "{w.notes}"</span>
                                  </>
                                )}
                              </div>
                            </div>

                            <button 
                              onClick={() => handleRemoveDraftWish(w.id)}
                              className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all border border-rose-100/40 shrink-0 cursor-pointer hover:border-rose-300"
                              title="حذف هذه الرغبة"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        );
                      })}

                    {/* CONFIRM AND SUBMIT OVERALL */}
                    <div className="mt-6 pt-4 border-t border-amber-250 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <p className="text-xs text-amber-800 font-medium">
                        يرجى مراجعة الرغبات المذكورة أعلاه بعناية قبل الضغط على زر الإرسال لتأكيدها بملفات الكلية.
                      </p>
                      
                      <button
                        onClick={handleSubmitAllWishes}
                        disabled={isLoading}
                        className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-extrabold text-sm rounded-xl shadow-lg hover:brightness-105 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                        تأكيد الإرسال النهائي وحفظ الطلبات
                      </button>
                    </div>

                  </div>
                )}

              </div>
            )}
          </div>
        )}

        {/* 2. ADMINISTRATOR PORTAL & LOGIN */}
        {isAdminMode && (
          <div>
            {!isAdminLoggedIn ? (
              <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-8 md:p-10 max-w-md mx-auto relative overflow-hidden mt-12 transition-all hover:shadow-2xl duration-300">
                <div className="absolute top-0 right-0 left-0 h-2 bg-gradient-to-r from-teal-600 via-emerald-600 to-[#003366]"></div>
                
                <div className="w-16 h-16 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl border border-slate-200 shadow-sm transition-transform hover:rotate-6 duration-300">
                  🔐
                </div>

                <h2 className="text-xl md:text-2xl font-extrabold text-center text-slate-900 tracking-tight">بوابة رؤساء الأقسام</h2>
                <p className="text-xs text-center text-slate-500 mt-2.5 mb-6 font-medium leading-relaxed">
                  الرجاء كتابة رمز المرور الخاص بقسمكم للولوج إلى لوحة إدارة رغبات الأساتذة وإحصاءاتها.
                </p>

                {/* Secure isolation notice */}
                <div className="p-4 bg-amber-50/80 border border-amber-200/60 rounded-2xl text-xs text-amber-900 space-y-1.5 mb-6">
                  <div className="font-extrabold text-[#111827] flex items-center gap-1.5">
                    <span>🛡️ نظام عزل وحماية البيانات مفعّل:</span>
                  </div>
                  <p className="text-[10.5px] text-slate-700 leading-relaxed font-semibold">
                    لكل رئيس قسم رمز مرور فريد يُمكّنه من مراجعة رغبات أساتذة قسمه <b>حصراً</b> دون التداخل مع بقية الأقسام لضمان الفاعلية والسرية الفائقة.
                  </p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-4">
                  {adminError && (
                    <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-bold flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" /> {adminError}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-800 block">
                      رمز مرور الإدارة أو القسم (Passcode) <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="password" 
                      value={adminPasscode}
                      onChange={(e) => setAdminPasscode(e.target.value)}
                      placeholder="أدخل رمز المرور المخصص لقسمكم هنا"
                      className="w-full py-3 px-4 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-4 focus:ring-slate-900/10 focus:border-slate-800 transition-all text-center font-mono bg-slate-50 shadow-inner"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-black shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer mt-6 flex items-center justify-center gap-2"
                  >
                    <span>تسجيل الدخول كصاحب قرار</span>
                    <span className="text-base">&larr;</span>
                  </button>
                </form>

                {/* Helpful list of departments codes during testing/evaluation */}
                <div className="mt-8 pt-6 border-t border-slate-100 text-right">
                  <h4 className="text-[10.5px] font-black text-slate-400 uppercase mb-3 tracking-wide">💡 رموز المرور للتجربة:</h4>
                  <div className="grid grid-cols-1 gap-2 text-[10px] text-slate-600">
                    <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center px-3">
                      <span className="font-bold">رئيس قسم الرياضيات</span>
                      <code className="bg-slate-200 text-slate-800 rounded px-1 font-bold">math_dept_2026</code>
                    </div>
                    <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center px-3">
                      <span className="font-bold">رئيس قسم الفيزياء</span>
                      <code className="bg-slate-200 text-slate-800 rounded px-1 font-bold">physics_dept_2026</code>
                    </div>
                    <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center px-3">
                      <span className="font-bold">رئيس قسم الكيمياء</span>
                      <code className="bg-slate-200 text-slate-800 rounded px-1 font-bold">chemistry_dept_2026</code>
                    </div>
                    <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center px-3">
                      <span className="font-bold">رئيس جذع مشترك (SM)</span>
                      <code className="bg-slate-200 text-slate-800 rounded px-1 font-bold">common_dept_2026</code>
                    </div>
                    <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center px-3">
                      <span className="font-bold">العميد / الإدارة العامة</span>
                      <code className="bg-slate-200 text-slate-800 rounded px-1 font-bold font-mono">ouargla2026</code>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* DUSTED ADMIN LISTS */
              <div className="space-y-6">
                
                {/* ADMIN TOOLBAR METRICS */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 text-white p-5 rounded-2xl shadow-sm">
                  <div>
                    <h3 className="text-base font-extrabold flex items-center gap-2">
                      <span>⚙️ لوحة تحكم: {adminUser ? adminUser.name : "رؤساء الكلية والأقسام"}</span>
                    </h3>
                    <p className="text-[11px] text-slate-300 mt-1">
                      البريد المرتبط: <span className="font-mono text-emerald-400">{adminUser ? adminUser.email : ""}</span> | فرز وتصنيف رغبات ومساهمات الأساتذة بملفات الكلية التدريسية لموسم 2024/2025
                    </p>
                    <p className="text-[10px] text-emerald-450 font-black mt-1">
                      📬 عند ضغط زر "تصدير ملف Excel الملوّن والمنسّق" بالأسفل، سيقوم النظام تلقائياً بتحميل كشف Excel رائع وتفاعلي مع إرسال نسخة مطابقة ومزمنة إلى بريدك الإلكتروني و Google Sheets معاً!
                    </p>
                  </div>

                  <button 
                    onClick={handleAdminLogout}
                    className="px-3.5 py-1.5 bg-white/10 text-white rounded-xl hover:bg-white/20 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <LogOut className="h-3.5 w-3.5" /> خروج الإدارة
                  </button>
                </div>

                {/* STATS COUNT */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between text-right">
                    <span className="text-xs text-slate-400 font-bold">إجمالي رغبات المواد</span>
                    <strong className="text-2xl font-black text-[#003366] mt-2 block">{totalSubmissions}</strong>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between text-right">
                    <span className="text-xs text-slate-400 font-bold">الأساتذة المشاركون</span>
                    <strong className="text-2xl font-black text-teal-600 mt-2 block">{uniqueTeachers}</strong>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between text-right">
                    <span className="text-xs text-slate-400 font-bold">المواد التدريسية المختارة</span>
                    <strong className="text-2xl font-black text-indigo-650 mt-2 block">{uniqueModules}</strong>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between text-right">
                    <span className="text-xs text-slate-400 font-bold">الأقسام النشطة</span>
                    <strong className="text-2xl font-black text-amber-600 mt-2 block">{activeDepts}</strong>
                  </div>
                </div>

                {/* DEPARTMENTS TABS FOR FILTER & DOWNLOADING */}
                <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm space-y-5">
                  
                  {/* Filter Dept & Excel Export */}
                  <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="flex flex-wrap gap-1.5">
                      {(!adminUser || adminUser.dept === 'all') && (
                        <button 
                          onClick={() => setAdminFilterDept('all')}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                            adminFilterDept === 'all' 
                              ? 'bg-[#003366] text-white border-none shadow-sm' 
                              : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          📊 جميع الأقسام ({visibleWishes.length})
                        </button>
                      )}
                      {Object.entries(DEPT_LABELS)
                        .filter(([key]) => !adminUser || adminUser.dept === 'all' || adminUser.dept === key)
                        .map(([key, label]) => {
                          const count = visibleWishes.filter(w => w.department === key).length;
                          return (
                            <button
                              key={key}
                              onClick={() => setAdminFilterDept(key)}
                              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                adminFilterDept === key 
                                  ? 'bg-[#003366] text-white border-none shadow-sm' 
                                  : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              {key === 'common' ? '🔬 جذع مشترك' : key === 'math' ? '📐 رياضيات' : key === 'physics' ? '⚛️ فيزياء' : '🧪 كيمياء'} ({count})
                            </button>
                          );
                        })}
                    </div>

                    <div className="flex flex-wrap gap-2 items-center">
                      <button
                        onClick={() => setShowEmailsLog(!showEmailsLog)}
                        className={`px-3 py-1.5 text-xs font-extrabold rounded-lg shadow-sm transition-all flex items-center gap-1.5 border cursor-pointer ${
                          showEmailsLog 
                            ? 'bg-amber-100 text-amber-800 border-amber-300' 
                            : 'bg-amber-50/60 hover:bg-amber-100/50 text-amber-900 border-amber-200'
                        }`}
                      >
                        📬 أرشيف البريد التلقائي ({emails.length})
                      </button>
                      <button
                        onClick={() => exportWishesToCSV(adminFilterDept)}
                        className="px-4 py-2 bg-[#003366] hover:bg-[#002244] text-white text-xs font-black rounded-lg shadow-sm transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        <FileSpreadsheet className="h-4 w-4 text-emerald-400" /> تصدير ملف Excel الملوّن والمنسّق 📊
                      </button>
                    </div>
                  </div>

                  {/* Multi Filters Row: Search / Status filters */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                    {/* Search query */}
                    <div className="relative">
                      <span className="absolute inset-y-0 right-3 flex items-center text-slate-400 pointer-events-none">
                        <Search className="h-4 w-4" />
                      </span>
                      <input
                        type="text"
                        placeholder="بحث بالأستاذ، البريد أو المادة..."
                        value={adminSearchTerm}
                        onChange={(e) => setAdminSearchTerm(e.target.value)}
                        className="w-full pr-9 pl-3 py-2 bg-white border border-slate-200 text-xs md:text-sm rounded-xl focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      />
                      {adminSearchTerm && (
                        <button 
                          onClick={() => setAdminSearchTerm('')} 
                          className="absolute inset-y-0 left-3 flex items-center text-slate-450 hover:text-slate-600"
                        >
                          &times;
                        </button>
                      )}
                    </div>

                    {/* Status filter */}
                    <div className="md:col-span-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-slate-400 font-bold shrink-0">فلترة بحالة القرار:</span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          onClick={() => setAdminFilterStatus('all')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                            adminFilterStatus === 'all' 
                              ? 'bg-slate-700 text-white border-slate-700 shadow-sm' 
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          الكل ({filteredWishes.length})
                        </button>
                        <button
                          onClick={() => setAdminFilterStatus('pending')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                            adminFilterStatus === 'pending' 
                              ? 'bg-amber-600 text-white border-amber-600 shadow-sm' 
                              : 'bg-white text-amber-650 border-slate-200 hover:bg-amber-50/60'
                          }`}
                        >
                          ⏳ قيد المراجعة ({visibleWishes.filter(w => (w.status || 'pending') === 'pending').length})
                        </button>
                        <button
                          onClick={() => setAdminFilterStatus('accepted')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                            adminFilterStatus === 'accepted' 
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' 
                              : 'bg-white text-emerald-600 border-slate-200 hover:bg-emerald-50/60'
                          }`}
                        >
                          🟢 مقبول ({visibleWishes.filter(w => w.status === 'accepted').length})
                        </button>
                        <button
                          onClick={() => setAdminFilterStatus('rejected')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                            adminFilterStatus === 'rejected' 
                              ? 'bg-rose-600 text-white border-rose-600 shadow-sm' 
                              : 'bg-white text-rose-600 border-slate-200 hover:bg-rose-50/60'
                          }`}
                        >
                          ❌ مرفوض ({visibleWishes.filter(w => w.status === 'rejected').length})
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Automated Sent Emails History Block */}
                  {showEmailsLog && (
                    <div className="bg-amber-50/40 border-2 border-dashed border-amber-200 p-5 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-amber-200">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">📯</span>
                          <div>
                            <h4 className="text-sm font-black text-amber-900">أرشيف الإشعارات والبريد الإلكتروني التلقائي الصادر للأساتذة</h4>
                            <p className="text-[10px] text-amber-700">سجل الرسائل التي يتم إرسالها تلقائياً للأستاذ بمجرد قيامكم باعتماد وقبول رغبته داخل المنصة بنجاح</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => setShowEmailsLog(false)}
                          className="px-2 py-0.5 hover:bg-amber-150 text-amber-800 rounded-lg transition-colors cursor-pointer text-xs font-bold"
                        >
                          إغلاق الأرشيف &times;
                        </button>
                      </div>

                      {emails.length === 0 ? (
                        <p className="text-xs text-amber-600 text-center py-6 italic">لم يتم إرسال أي رسالة بريد إلكتروني تلقائية بعد. قم بقبول إحدى الرغبات لتجربة إرسال البريد التلقائي!</p>
                      ) : (
                        <div className="max-h-[300px] overflow-y-auto space-y-2.5 divide-y divide-amber-100 pr-1.5">
                          {emails.slice().reverse().map((m) => (
                            <div key={m.id} className="pt-2 text-xs select-text">
                              <div className="flex items-center justify-between gap-1 text-[10px] text-amber-800 font-bold">
                                <span>📬 المُستلم للأستاذ: {m.teacherName} ({m.teacherEmail})</span>
                                <span className="font-mono text-slate-500">{new Date(m.sentAt).toLocaleString('ar-DZ')}</span>
                              </div>
                              <p className="font-bold text-amber-900 mt-1">الموضوع: {m.subject}</p>
                              <div className="bg-white/80 p-3 rounded-xl mt-1.5 border border-amber-100 text-[11px] text-slate-700 whitespace-pre-line leading-relaxed">
                                {m.body}
                              </div>
                              <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 mt-1 font-bold">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                تم الإرسال بنجاح عبر بريد المنصة الفرعي
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* SUBMISSIONS LISTING TABLE */}
                  {isLoading ? (
                    <div className="py-12 flex justify-center items-center text-slate-400">
                      <Loader2 className="h-6 w-6 animate-spin" /> <span className="mr-2 text-sm font-bold">جاري تحميل الرغبات بمتصفحك...</span>
                    </div>
                  ) : filteredWishes.length === 0 ? (
                    <div className="py-16 text-center text-slate-400">
                      <Layers className="h-10 w-10 mx-auto opacity-30 mb-3" />
                      <p className="text-sm font-bold">لا توجد طلبات رغبات مسجلة في هذا التصفح حالياً تطابق الفرز</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-xl border border-slate-150">
                      <table className="w-full text-right border-collapse text-xs md:text-sm">
                        <thead>
                          <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                            <th className="py-3 px-4 text-slate-500 font-bold">#</th>
                            <th className="py-3 px-4 font-bold text-slate-800">الأستاذ والبريد</th>
                            <th className="py-3 px-4 font-bold text-slate-800">القسم / المستوى</th>
                            <th className="py-3 px-4 font-bold text-slate-800">المادة</th>
                            <th className="py-3 px-4 font-bold text-slate-800">عن الحصص</th>
                            <th className="py-3 px-4 font-bold text-slate-800">أفواج / ملاحظات</th>
                            <th className="py-3 px-4 font-bold text-slate-800 text-center w-28">الحالة والقرار</th>
                            <th className="py-3 px-1 font-bold text-slate-800 text-center w-24">الخيارات</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredWishes.map((w, i) => (
                            <tr key={w.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="py-3.5 px-4 text-slate-400 font-bold">{i + 1}</td>
                              <td className="py-3.5 px-4">
                                <strong className="text-slate-800 font-extrabold block">{w.teacher_name}</strong>
                                <span className="text-[10px] text-slate-400 block mt-0.5" style={{ direction: 'ltr', textAlign: 'right' }}>
                                  {w.teacher_email} ({w.teacher_rank})
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="text-[11px] font-black text-slate-600 block">{w.department_label}</span>
                                <span className="text-[10px] text-indigo-650 font-bold block mt-0.5">{w.year_level}</span>
                              </td>
                              <td className="py-3.5 px-4">
                                {(() => {
                                  const { cleanName, specialty } = parseModuleSpecialtyAndName(w.module_name);
                                  return (
                                    <>
                                      <span className="font-extrabold text-slate-800 block">{cleanName}</span>
                                      {specialty && (
                                        <span className="inline-block mt-1 bg-teal-50 text-teal-850 px-1.5 py-0.2 rounded text-[9px] font-black border border-teal-200">
                                          🎓 {specialty.split(' (')[0]}
                                        </span>
                                      )}
                                    </>
                                  );
                                })()}
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {(w.module_name.includes('أساسية') || w.module_name.includes('Fondamentale')) && (
                                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.2 rounded text-[9px] font-extrabold">
                                      🛡️ أساسية (Fond)
                                    </span>
                                  )}
                                  {w.module_name.includes('S1') && (
                                    <span className="bg-sky-50 text-sky-850 border border-sky-200 px-1.5 py-0.2 rounded text-[9px] font-extrabold">
                                      ❄️ سداسي 1
                                    </span>
                                  )}
                                  {w.module_name.includes('S2') && (
                                    <span className="bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.2 rounded text-[9px] font-extrabold">
                                      ☀️ سداسي 2
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="flex flex-wrap gap-1">
                                  {w.lesson_types.map(t => (
                                    <span key={t} className={`px-1 rounded text-[9px] font-extrabold ${
                                      t === 'Cours' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                                      t === 'TD' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                      'bg-amber-50 text-amber-800 border border-amber-200'
                                    }`}>
                                      {t === 'Cours' ? 'محاضرة' : t === 'TD' ? 'موجهة' : 'تطبيقية'}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td className="py-3.5 px-4 text-xs">
                                {w.group_count ? (
                                  <span className="block font-bold text-slate-700">أفواج: {w.group_count}</span>
                                ) : (
                                  <span className="block text-slate-400">أفواج: -</span>
                                )}
                                {w.notes ? (
                                  <span className="block text-[10px] text-slate-400 mt-0.5 italic max-w-[150px] truncate" title={w.notes}>
                                    "{w.notes}"
                                  </span>
                                ) : (
                                  <span className="block text-[10px] text-slate-350 mt-0.5">-</span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                {(() => {
                                  const s = w.status || 'pending';
                                  if (s === 'accepted') {
                                    return (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-750 border border-emerald-250 shadow-sm animate-pulse">
                                        🟢 مقبول (مُرسل 📧)
                                      </span>
                                    );
                                  } else if (s === 'rejected') {
                                    return (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-rose-50 text-rose-600 border border-rose-200">
                                        ❌ مرفوض
                                      </span>
                                    );
                                  } else {
                                    return (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-50 text-amber-700 border border-amber-200">
                                        ⏳ قيد المراجعة
                                      </span>
                                    );
                                  }
                                })()}
                              </td>
                              <td className="py-3.5 px-1 text-center">
                                <div className="flex items-center justify-center gap-1">
                                  {/* Quick accept / pending toggle button */}
                                  {(w.status || 'pending') !== 'accepted' ? (
                                    <button
                                      onClick={() => handleUpdateWishStatus(w.id, 'accepted')}
                                      className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 rounded-lg transition-colors border border-emerald-200 cursor-pointer font-black text-xs"
                                      title="موافقة وإرسال بريد تلقائي بالقبول"
                                    >
                                      قبول ✅
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => handleUpdateWishStatus(w.id, 'pending')}
                                      className="p-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded text-[10px] border border-slate-300 font-bold cursor-pointer"
                                      title="إعادة تعيين إلى قيد المراجعة"
                                    >
                                      تراجع ⏳
                                    </button>
                                  )}

                                  {/* Quick reject / pending toggle button */}
                                  {(w.status || 'pending') === 'pending' ? (
                                    <button
                                      onClick={() => handleUpdateWishStatus(w.id, 'rejected')}
                                      className="p-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100/80 rounded-lg transition-colors border border-rose-200 cursor-pointer font-bold text-xs"
                                      title="رفض الرغبة"
                                    >
                                      رفض
                                    </button>
                                  ) : (
                                    (w.status || 'pending') === 'rejected' && (
                                      <button
                                        onClick={() => handleUpdateWishStatus(w.id, 'pending')}
                                        className="p-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded text-[10px] border border-slate-300 font-bold cursor-pointer"
                                        title="إعادة إلى قيد المراجعة"
                                      >
                                        تراجع
                                      </button>
                                    )
                                  )}

                                  {/* Edit button */}
                                  <button 
                                    onClick={() => setEditingWish({ ...w })}
                                    className="p-1.5 hover:bg-slate-55 text-slate-400 hover:text-indigo-600 rounded-lg transition-colors cursor-pointer border border-transparent mr-1"
                                    title="تعديل بصفة رئيس قسم"
                                  >
                                    <Edit className="h-3.5 w-3.5" />
                                  </button>

                                  {/* Delete button */}
                                  <button 
                                    onClick={() => handleDeleteWish(w.id)}
                                    className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-605 rounded-lg transition-colors cursor-pointer border border-transparent"
                                    title="حذف نهائياً"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
                    <span>
                      تنبيه: يمكنك تنزيل ملف Excel الملون والمنظم لفتحه مباشرة ببرامج Microsoft Excel أو Google Sheets بجودة وتنسيقات رائعة.
                    </span>
                    <span>
                      الموسم الجامعي الحالي: 2024/2025
                    </span>
                  </div>

                </div>

              </div>
            )}
          </div>
        )}

      </main>

      {/* EMAIL DISPATCH TOAST REAL-TIME NOTIFICATION */}
      {notificationToast?.show && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm md:max-w-md w-11/12 bg-slate-900 border-2 border-emerald-500 text-white rounded-2xl shadow-2xl p-4 md:p-5 text-right font-sans">
          <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-2 mb-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xl">📬</span>
              <div>
                <h4 className="text-xs md:text-sm font-black text-emerald-400">تم إرسال بريد إلكتروني تلقائي بنجاح!</h4>
                <p className="text-[10px] text-slate-300">تم تفعيل القرار وإعلام الأستاذ بالقبول لحظياً</p>
              </div>
            </div>
            <button 
              onClick={() => setNotificationToast(null)}
              className="text-slate-400 hover:text-white px-1.5 focus:outline-none text-base cursor-pointer"
            >
              &times;
            </button>
          </div>

          <div className="text-xs space-y-1.5">
            <div>
              <span className="text-slate-400 font-bold">المستلم: </span>
              <span className="font-mono text-emerald-350">{notificationToast.teacherEmail} ({notificationToast.teacherName})</span>
            </div>
            <div>
              <span className="text-slate-400 font-bold">الموضوع: </span>
              <span className="text-slate-100 font-bold">{notificationToast.subject}</span>
            </div>
            <div className="mt-2 text-[10px] leading-relaxed text-slate-300 bg-white/5 p-2 rounded-lg max-h-[140px] overflow-y-auto font-mono text-right whitespace-pre-line" style={{ direction: 'rtl', textAlign: 'right' }}>
              {notificationToast.body}
            </div>
            <div className="flex items-center gap-1 text-[9px] text-emerald-400 mt-2 font-bold justify-end">
              <span>● بريد المنصة الآلي: STATUS_CODE_200_DISPATCHED</span>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN EDITING MODAL OVERLAY */}
      {editingWish && (
        <div className="fixed inset-0 z-55 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-sm animate-fade-in text-right" style={{ direction: 'rtl' }}>
          <div className="bg-white rounded-3xl w-full max-w-lg border border-slate-200 shadow-2xl p-6 md:p-8 space-y-6 relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-indigo-50 text-indigo-700 rounded-xl">🔧</span>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">تعديل رغبة الأستاذ بصفة رئيس القسم</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">صاحب الرغبة: {editingWish.teacher_name} ({editingWish.teacher_rank})</p>
                </div>
              </div>
              <button 
                onClick={() => setEditingWish(null)}
                className="p-1 px-2.5 text-slate-400 hover:text-slate-605 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer text-lg"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4">
              {/* Module Name Field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">المادة التدريسية / بيداغوجيا</label>
                <input 
                  type="text"
                  value={editingWish.module_name}
                  onChange={(e) => setEditingWish({ ...editingWish, module_name: e.target.value })}
                  className="w-full py-2 px-3 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-100 text-slate-800"
                />
              </div>

              {/* Year level select */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">السنة التدريسية / المستوى المستهدف</label>
                <select
                  value={editingWish.year_level}
                  onChange={(e) => setEditingWish({ ...editingWish, year_level: e.target.value })}
                  className="w-full py-2 px-3 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-100 bg-white"
                >
                  <option value="ليسانس سنة أولى L1">ليسانس سنة أولى L1</option>
                  <option value="ليسانس سنة ثانية L2">ليسانس سنة ثانية L2</option>
                  <option value="ليسانس سنة ثالثة L3">ليسانس سنة ثالثة L3</option>
                  <option value="ماستر سنة أولى M1">ماستر سنة أولى M1</option>
                  <option value="ماستر سنة ثانية M2">ماستر سنة ثانية M2</option>
                </select>
              </div>

              {/* Lesson Types Checkboxes */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">طبيعة الحصص البيداغوجية</label>
                <div className="flex gap-4 p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                  {['Cours', 'TD', 'TP'].map(type => {
                    const active = editingWish.lesson_types?.includes(type);
                    return (
                      <label key={type} className="flex items-center gap-2 cursor-pointer text-xs font-black text-slate-700">
                        <input 
                          type="checkbox"
                          checked={active}
                          onChange={() => {
                            let curr = editingWish.lesson_types ? [...editingWish.lesson_types] : [];
                            if (curr.includes(type)) {
                              curr = curr.filter(t => t !== type);
                            } else {
                              curr.push(type);
                            }
                            setEditingWish({ ...editingWish, lesson_types: curr });
                          }}
                          className="h-4 w-4 text-indigo-600 border-slate-200 rounded focus:ring-indigo-500"
                        />
                        {type === 'Cours' ? 'محاضرة' : type === 'TD' ? 'أعمال موجهة' : 'أعمال تطبيقية'}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Group counts */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">عدد المجموعات / الأفواج المفضلة (اختياري)</label>
                <input 
                  type="number"
                  min="1"
                  value={editingWish.group_count || ''}
                  onChange={(e) => setEditingWish({ ...editingWish, group_count: e.target.value ? parseInt(e.target.value, 10) : '' })}
                  className="w-full py-2 px-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-150"
                  placeholder="مثال: 2"
                />
              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">ملاحظات توضيحية إضافية للأستاذ (اختياري)</label>
                <textarea 
                  value={editingWish.notes || ''}
                  onChange={(e) => setEditingWish({ ...editingWish, notes: e.target.value })}
                  className="w-full py-2 px-3 border border-slate-205 rounded-xl text-xs h-16 resize-none focus:ring-2 focus:ring-indigo-150"
                  placeholder="ملاحظات حول التوقيت، رغبات بيداغوجية أخرى إلخ..."
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-slate-100 justify-end">
              <button 
                onClick={() => setEditingWish(null)}
                className="px-4 py-2 hover:bg-slate-50 text-slate-500 rounded-xl border border-slate-200 text-xs font-bold transition-all cursor-pointer"
              >
                إلغاء
              </button>
              <button 
                onClick={handleUpdateWishDetails}
                disabled={isLoading}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black transition-all flex items-center gap-1 cursor-pointer disabled:bg-slate-350 shadow-sm"
              >
                {isLoading && <Loader2 className="h-3 w-3 animate-spin" />}
                حفظ التغييرات ✅
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* FOOTER INFORMATIONAL BLOCK */}
      <footer className="max-w-4xl mx-auto px-4 mt-8">
        <div className="bg-white border border-slate-150 rounded-2xl p-5 text-center text-xs md:text-sm text-slate-600 shadow-sm">
          <span className="font-black text-[#004d40]">كلية الرياضيات وعلوم المادة &bull; اللجنة العلمية لمتابعة المشاريع والقرارات</span>
          <p className="mt-1 font-medium text-slate-500">
            تم تصميم هذه البدائل الأمنية التزاماً بمعايير حماية البيانات التامة وضمان ميكانيكية دقيقة لتسجيل الرغبات.
          </p>
        </div>
      </footer>
    </div>
  );
}
