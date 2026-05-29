"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, Cog, Crown, DollarSign, Gauge, Sparkles, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/technology-logo-template_23-2150529472.jpg"
      logoAlt="KTX Logo"
      brandName="Khalid Trade X"
      button={{
        text: "Start Trading",
        href: "#hero",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "downward-rays-animated-grid",
      }}
      title="Unleash Intelligent Forex Trading"
      description="Khalid Trade X (KTX) is your AI-powered automated forex trading system, leveraging Smart Money concepts for precision execution and real-time control. Maximize profits, minimize risk."
      tag="Advanced AI"
      tagIcon={Zap}
      buttons={[
        {
          text: "Get Started",
          href: "#features",
        },
        {
          text: "View Demo",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/representation-user-experience-interface-design-smartphone_23-2150165982.jpg"
      imageAlt="Mobile trading dashboard with charts and bot status"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About KTX"
      title="Your Edge in the Forex Market"
      description="Khalid Trade X (KTX) redefines automated trading with its intelligent engine built on Smart Money concepts. Designed by fintech experts, it offers unparalleled control and performance for both novice and experienced traders."
      subdescription="Our mobile-first PWA ensures you have complete command of your trading bot, anytime, anywhere. Connect securely to MT5 and execute strategies with confidence."
      icon={Cog}
      imageSrc="http://img.b2bpic.net/free-photo/chairman-advisory-board-transmits-potential-company-expansion-plans_482257-90902.jpg"
      imageAlt="Professional trader analyzing charts on multiple screens"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Smart Money Concepts",
          description: "Our engine simulates advanced liquidity sweeps and market structure shifts (BOS) for high-probability trade setups.",
          imageSrc: "http://img.b2bpic.net/free-photo/cool-background-blank-wallpaper-place-your-concept_1194-641481.jpg",
          imageAlt: "Abstract representation of smart money concepts",
        },
        {
          title: "Real-time Bot Control",
          description: "Start, stop, and fine-tune your trading bot instantly from your mobile app. Adjust lot size, risk, and max trades on the fly.",
          imageSrc: "http://img.b2bpic.net/free-photo/robot-showing-low-results-statistics_1048-3511.jpg",
          imageAlt: "Hand interacting with mobile trading bot controls",
        },
        {
          title: "Seamless MT5 Integration",
          description: "Connect your MT5 account (demo/live) to KTX for automated market orders, account monitoring, and trade execution.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-cryptocurrency-rendering-design_23-2149074560.jpg",
          imageAlt: "KTX and MT5 logos connected by data lines",
        },
      ]}
      title="Intelligent Trading Features"
      description="KTX brings cutting-edge technology to your fingertips, empowering your trading decisions with precision and automation."
      tag="Core Capabilities"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "prod-basic-bot",
          name: "KTX Basic Bot",
          price: "Free Trial",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-checking-his-stock-market-investments-while-company-loses-money_482257-23227.jpg",
          imageAlt: "Icon representing basic trading bot",
        },
        {
          id: "prod-pro-bot",
          name: "KTX Pro Bot",
          price: "$99/month",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-looking-into-crypto-currency-stock-market_482257-2365.jpg",
          imageAlt: "Icon representing pro trading bot",
        },
        {
          id: "prod-elite-bot",
          name: "KTX Elite Bot",
          price: "$299/month",
          imageSrc: "http://img.b2bpic.net/free-vector/company-conference-room-business-briefing-company-board-meeting-top-managers-mentorship-boss-instructing-employees-colleagues-conversation_335657-2352.jpg",
          imageAlt: "Icon representing elite trading bot",
        },
        {
          id: "prod-risk-manager",
          name: "Advanced Risk Manager",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/stunning-neon-glowing-heart_23-2151939508.jpg",
          imageAlt: "Icon representing risk management",
        },
        {
          id: "prod-mobile-pwa",
          name: "Mobile PWA Access",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/corporate-culture-composition-with-computer-windows-arrows-gear-icons-trophy-cup-doodle-characters-coworkers-vector-illustration_1284-82460.jpg",
          imageAlt: "Icon representing mobile PWA",
        },
        {
          id: "prod-live-charts",
          name: "Real-time Charting",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/isolated-copy-space-screen-running-laptop-fintech-annual-reports_482257-126520.jpg",
          imageAlt: "Icon representing live charts",
        },
      ]}
      title="Explore Our KTX Offerings"
      description="Choose the KTX solution that best fits your trading style and elevate your forex strategy to the next level."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "metric-1",
          icon: TrendingUp,
          title: "Avg. Monthly ROI",
          value: "15%+",
        },
        {
          id: "metric-2",
          icon: Gauge,
          title: "Uptime",
          value: "99.9%",
        },
        {
          id: "metric-3",
          icon: DollarSign,
          title: "Trades Executed",
          value: "100K+",
        },
      ]}
      title="Transparent Performance"
      description="KTX delivers consistent results, backed by robust simulations and strategic risk management."
      tag="Our Track Record"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "plan-basic",
          badge: "Trial",
          badgeIcon: Sparkles,
          price: "Free",
          subtitle: "Explore core features",
          buttons: [
            {
              text: "Start Free Trial",
              href: "#",
            },
          ],
          features: [
            "Demo MT5 connection",
            "Basic bot control",
            "Live status panel",
            "Simulated trading",
          ],
        },
        {
          id: "plan-pro",
          badge: "Popular",
          badgeIcon: Award,
          price: "$99/month",
          subtitle: "Automate with confidence",
          buttons: [
            {
              text: "Go Pro",
              href: "#",
            },
          ],
          features: [
            "All Basic features",
            "Live MT5 connection",
            "Smart Money AI simulation",
            "Advanced risk controls",
            "Real-time chart visualization",
          ],
        },
        {
          id: "plan-elite",
          badge: "Premium",
          badgeIcon: Crown,
          price: "$299/month",
          subtitle: "Unlock ultimate advantage",
          buttons: [
            {
              text: "Go Elite",
              href: "#",
            },
          ],
          features: [
            "All Pro features",
            "Priority support",
            "Exclusive beta features",
            "Customizable strategies",
            "Dedicated account manager",
          ],
        },
      ]}
      title="Choose Your KTX Plan"
      description="Select the ideal subscription for your trading ambitions. Scale your automation as you grow."
      tag="Pricing"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Johnson",
          handle: "@sarahj_trade",
          testimonial: "KTX has revolutionized my forex trading. The Smart Money logic is incredibly accurate, and the mobile control gives me peace of mind.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-senior-man-holding-smart-phone_23-2147935571.jpg",
          imageAlt: "Sarah Johnson",
        },
        {
          id: "t2",
          name: "Michael Chen",
          handle: "@mike_forex",
          testimonial: "The real-time control and MT5 integration are seamless. I can manage my bot from anywhere, which is crucial for my busy schedule.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/factory-inspector-suit-monitoring-solar-panel-production-output_482257-125982.jpg",
          imageAlt: "Michael Chen",
        },
        {
          id: "t3",
          name: "Emily Rodriguez",
          handle: "@emily_algos",
          testimonial: "Drawdown protection and risk control features are top-notch. KTX makes automated trading safe and profitable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-meeting-night_53876-89025.jpg",
          imageAlt: "Emily Rodriguez",
        },
        {
          id: "t4",
          name: "David Kim",
          handle: "@davidk_invests",
          testimonial: "I was skeptical about AI in trading, but KTX's performance metrics speak for themselves. This system is a game-changer.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-model-holding-book-red-wall_114579-56021.jpg",
          imageAlt: "David Kim",
        },
        {
          id: "t5",
          name: "Jessica Lee",
          handle: "@jess_fx",
          testimonial: "The mobile PWA is fantastic – intuitive and responsive. KTX provides me with an unfair advantage in the market.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-asmr-artist-uses-quality-mic-studio-anti-stress-video_482257-124195.jpg",
          imageAlt: "Jessica Lee",
        },
      ]}
      showRating={true}
      title="What Our Traders Say"
      description="Hear from successful users who have transformed their trading with KTX."
      tag="Success Stories"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What is Khalid Trade X (KTX)?",
          content: "KTX is an AI-powered automated forex trading system designed to execute trades based on Smart Money concepts, offering real-time control via a mobile-first web app.",
        },
        {
          id: "q2",
          title: "How does KTX connect to MetaTrader 5 (MT5)?",
          content: "KTX integrates with MT5 through a robust Python backend, using the MetaTrader5 package to enable market orders, account monitoring, and trade execution directly from your linked MT5 account.",
        },
        {
          id: "q3",
          title: "What are Smart Money concepts?",
          content: "Smart Money concepts in KTX refer to simulated advanced institutional trading strategies like liquidity sweeps and market structure shifts (Break of Structure - BOS) to identify high-probability entry and exit points.",
        },
        {
          id: "q4",
          title: "Is KTX suitable for beginners?",
          content: "Yes, KTX is designed with user-friendly controls and built-in risk management, making it accessible for beginners while offering advanced features for experienced traders.",
        },
        {
          id: "q5",
          title: "How does KTX protect against drawdown?",
          content: "KTX includes advanced risk management features such as maximum trades limits, lot size control, and a drawdown protection system that can automatically stop trading if equity drops below a predefined threshold.",
        },
        {
          id: "q6",
          title: "Can I use KTX on a demo account?",
          content: "Absolutely. KTX fully supports connection to MT5 demo accounts, allowing you to test and familiarize yourself with the system's capabilities without risking real capital.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Find quick answers to the most frequently asked questions about Khalid Trade X (KTX)."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to experience the future of forex trading? Connect with the KTX team to learn more, schedule a demo, or get started with your automated trading journey."
      buttons={[
        {
          text: "Contact Support",
          href: "#",
        },
        {
          text: "Request Demo",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/panoramic-view-dubai-city-illuminated-neon-spectrum_23-2151305304.jpg"
      imageAlt="Futuristic city skyline representing global finance"
      logoSrc="http://img.b2bpic.net/free-vector/technology-logo-template_23-2150529472.jpg"
      logoAlt="KTX Logo"
      logoText="Khalid Trade X"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Technology",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Disclaimer",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Khalid Trade X. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
