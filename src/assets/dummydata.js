import {  FaLeaf, FaHeart,  FaMoneyBillWave, FaSeedling  } from 'react-icons/fa';
import { FaBolt, FaRegClock, FaCalendarCheck, FaFire } from 'react-icons/fa';
import { FaFacebook, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { FiUser, FiSmartphone, FiMail, FiHome } from 'react-icons/fi';
import { FaUtensils } from 'react-icons/fa';
import { GiChefToque, GiFoodTruck, GiScooter } from 'react-icons/gi';
import IA1 from './IA1.png';
import IA2 from './IA2.png';
import IA3 from './IA3.png';
import IA4 from './IA4.png';
import IA5 from './IA5.png';
import IA6 from './IA6.png';

import Pashu from "./Pashu.png";
import OhnNoKhaoSwe from "./OhnNoKhaoSwe.png";
import LaPhatThoke from "./LaPhatThoke.png";
import KungPaoChicken from "./KungPaoChicken.png";
import AvocadoJuice from "./AvocadoJuice.png";
import LemonSalad from "./LemonSalad.png";
import MalaXiangGuo from "./MalaXiangGuo.png"
// import PannerTikka from "./PannerTikka.png";
import Sandwich from "./Sandwich.png";

import BannerImage from "./BannerImage.png";
import Image1 from "./Image1.png";
import Image2 from "./Image2.png";
import Image3 from "./Image3.png";
import Image4 from "./Image4.png";
import Video from "./Video.mp4";

// ABOUT PAGE
export const features = [
    {
        id: 1,
        title: "QuickBite Delivery",
        text: "Hungry? We’re already on the way!",
        icon: GiScooter, // store the component reference
        img: IA1,
    },
    {
        id: 2,
        title: "Fair Price",
        text: "Great taste doesn’t have to be expensive",
        icon: FaMoneyBillWave,
        img: IA2,
    },
    {
        id: 3,
        title: "Fresh & Hygienic",
        text: "Prepared in a hygienic kitchen with fresh ingredients ",
        icon: FaSeedling,
        img: IA3,
    },
];

export const stats = [
    {
        number: '1K+',
        label: 'Deliveries',
        icon: GiFoodTruck,
        gradient: 'from-amber-500 via-orange-400 to-yellow-600',
    },
    {
        number: '95%',
        label: 'Satisfaction',
        icon: FaHeart,
        gradient: 'from-rose-500 via-amber-500 to-yellow-500',
    },
    {
        number: '15+',
        label: 'Student Apartments',
        icon: FaLeaf,
        gradient: 'from-emerald-500 via-amber-500 to-yellow-600',
    },
    {
        number: '8hrs',
        label: 'Support',
        icon: FaRegClock,
        gradient: 'from-amber-500 via-orange-400 to-rose-500',
    },
];

export const teamMembers = [
    {
        name: "Marco Yansen",
        role: "Executive Chef",
        img: IA4,
        bio: "3 Michelin stars | Small_Bites cuisine specialist",
        delay: 0.1,
        social: {
            twitter: "https://x.com/?lang=en",
            instagram: "https://www.instagram.com/",
            facebook: "https://www.facebook.com/",
            linkedin: "https://www.linkedin.com/",
        },
    },
    {
        name: "Amit Singh",
        role: "Pastry Chef",
        img: IA5,
        bio: "World Baking Champion | French desserts expert",
        delay: 0.3,
        social: {
            twitter: "https://x.com/?lang=en",
            instagram: "https://www.instagram.com/",
            facebook: "https://www.facebook.com/",
            linkedin: "https://www.linkedin.com/",
        },
    },
    {
        name: "Akash Trivedi",
        role: "Sushi Chef",
        img: IA6,
        bio: "5th generation sushi chef | Traditional techniques",
        delay: 0.5,
        social: {
            twitter: "https://x.com/?lang=en",
            instagram: "https://www.instagram.com/",
            facebook: "https://www.facebook.com/",
            linkedin: "https://www.linkedin.com/",
        },
    },
];

// ABOUT HOMEPAGE
export const aboutfeature = [
    { icon: FaBolt, title: "Instant Ordering", text: "Quick Bites, Fast Clicks", color: "from-amber-400 to-orange-500" },
    { icon: FaRegClock, title: "Open Everyday!", text: 'Hungry? We’re Here', color: "from-rose-400 to-pink-600" },
    { icon: FaCalendarCheck, title: "Book It Now!", text: "Jump the Line, Get Served Fast", color: "from-emerald-400 to-cyan-600" },
    { icon: FaFire, title: "Signature Dishes", text: " Yummy Originals You’ll Love", color: "from-purple-400 to-indigo-600" }
];

// SPECIAL OFFER
export const commonTransition = "transition-all duration-300";
export const addButtonBase = "flex items-center gap-2 bg-gradient-to-r from-red-600 to-amber-600 text-white px-5 py-2.5 rounded-xl font-bold border-2 border-amber-400/30";
export const addButtonHover = "hover:gap-3 hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 relative overflow-hidden";

// SPECIAL MENU
export const cardData = [

    { id: 1, title: 'Pashu', rating: 4.5, hearts: 105, description: 'Fragrant, savory rice stir-fried Pashu-style', image: Pashu, popular: true, price: '3000-MMK' },
    { id: 2, title: 'Ohn No Khao Swe', rating: 5.0, hearts: 155, description: 'Creamy coconut chicken noodle soup with comforting spices', image: OhnNoKhaoSwe, bestseller: true, price: '2500-MMK' },
    { id: 3, title: 'Kung Pao Chicken', rating: 4.2, hearts: 85, description: 'Tender chicken cooked with rich royal-era spices', image: KungPaoChicken, price: '4000-MMK' },
    { id: 4, title: 'Laphat Thoke', rating: 4.8, hearts: 285, description: 'Crunchy, tangy, and packed with flavor-a true Burmese classic', image: LaPhatThoke, special: true, price: '2000-MMK' },
];
export const additionalData = [
    
    { id: 5, title: 'MalaXiangGuo', rating: 4.8, hearts: 210, description: 'A fiery stir-fry bursting with numbing spice, loaded with your favorite meats and veggies.', image: MalaXiangGuo, popular: true, price: '5000-MMK' },
    { id: 6, title: 'Lemon Salad', rating: 4.5, hearts: 165, description: `A bold mix of crushed lemons, chili, and local spices — it's a flavor explosion in every bite`, image: LemonSalad, price: '2000-MMK' },
    { id: 7, title: 'Sandwich', rating: 4.7, hearts: 190, description: 'Layered with fresh ingredients and creamy spreads — perfect for anytime cravings', image: Sandwich, price: '3500-MMK' },
    { id: 8, title: 'Avocado Juice', rating: 4.9, hearts: 275, description: `A smooth blend of ripe avocados — rich, cool, naturally satisfying, and refreshingly creamy`, image: AvocadoJuice, special: true, price: '2500-MMK' },
];

// FOOTER 
export const socialIcons = [
    { icon: FaFacebook, link: 'https://www.facebook.com/', color: '#3b5998', label: 'Facebook' },
    { icon: FaInstagram, link: 'https://www.instagram.com/', color: '#E1306C', label: 'Instagram' },
    { icon: FaXTwitter, link: 'https://x.com/', color: '#000', label: 'X' },
    { icon: FaYoutube, link: 'https://www.youtube.com/watch?v=oQoQAcbs2rM', color: '#FF0000', label: 'Youtube' },
];

// LOGIN 
export const inputBase = "w-full rounded-lg bg-[#2D1B0E] text-amber-100 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-600";
export const iconClass = "absolute top-1/2 transform -translate-y-1/2 left-3 text-amber-400";

// CONTACT
export const contactFormFields = [
    { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Enter your full name', Icon: FiUser },
    { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: '+95 12345 67890', pattern: "[+]{0,1}[0-9]{10,13}", Icon: FiSmartphone },
    { label: 'Email Address', name: 'email', type: 'email', placeholder: 'your.email@example.com', Icon: FiMail },
    { label: 'Address', name: 'address', type: 'text', placeholder: 'Enter your delivery address', Icon: FiHome },
    { label: 'Dish Name', name: 'dish', type: 'text', placeholder: 'Enter dish name (e.g., Butter Chicken)', Icon: FaUtensils },
];

// BANNER
export const bannerAssets = {
    bannerImage: BannerImage,
    orbitImages: [Image1, Image2, Image3, Image4],
    video: Video,
};