"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardFour from '@/components/sections/feature/FeatureCardFour';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Zap, Home, Search, Sun, Shield, Square, Package, DollarSign, Sparkles, Star, TrendingUp, TrendingDown, Award, Users, MessageSquare, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="sharp"
      contentWidth="small"
      sizing="large"
      background="animatedGrid"
      cardStyle="layered-gradient"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Products", id: "products" },
            { name: "Pricing", id: "pricing" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="EcoShield"
          button={{
            text: "Get Quote",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Transform Your Home's Energy Efficiency"
          description="EcoShield's door-to-door experts help you save money and protect the environment with personalized energy solutions for your home"
          tag="Energy Solutions"
          tagIcon={Zap}
          buttons={[
            { text: "Get Free Assessment", href: "contact" },
            { text: "Learn More", href: "about" }
          ]}
          imageSrc="https://pixabay.com/get/g540c21c149f363e32d6a9bf53955964431abd46fcdd8e23a4db7dfb0f6e2acdf5c473d907752d7a040ea62fca0aca248614cafd214970931991293d510c0005f_1280.jpg"
          imageAlt="Professional EcoShield consultant at customer's home"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About EcoShield"
          description={[
            "EcoShield is your trusted partner in home energy efficiency. Our door-to-door consultants bring personalized solutions directly to your doorstep.",
            "We specialize in solar installations, insulation upgrades, and energy-efficient windows that reduce your utility bills while protecting the environment."
          ]}
          buttons={[
            { text: "Our Services", href: "services" }
          ]}
          showBorder={true}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardFour
          title="Our Door-to-Door Services"
          description="Comprehensive energy solutions delivered directly to your home"
          tag="Services"
          tagIcon={Home}
          textboxLayout="default"
          animationType="slide-up"
          features={[
            {
              title: "Free Energy Audits",
              description: "Our certified professionals conduct comprehensive home energy assessments to identify areas where you can save money and improve comfort",
              icon: Search
            },
            {
              title: "Solar Panel Installation",
              description: "Custom solar solutions designed for your home's specific needs, with financing options and government incentive assistance",
              icon: Sun
            },
            {
              title: "Insulation Upgrades",
              description: "Professional insulation installation in attics, walls, and crawl spaces to maximize your home's energy efficiency year-round",
              icon: Shield
            },
            {
              title: "Energy-Efficient Windows",
              description: "High-performance window replacements that reduce energy costs while improving your home's comfort and curb appeal",
              icon: Square
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Solutions"
          description="Popular home energy packages that deliver maximum savings"
          tag="Products"
          tagIcon={Package}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "solar-complete",
              name: "Complete Solar System",
              price: "Starting at $15,999",
              imageSrc: "https://pixabay.com/get/g94297d59956cc1581dbba77ecf872df6ab6ec19914fbcab884c42a63de4caddca8623380bbf6aed54f8c3e5f4220eaab_1280.jpg",
              imageAlt: "Complete residential solar panel system"
            },
            {
              id: "insulation-package",
              name: "Whole Home Insulation",
              price: "Starting at $2,499",
              imageSrc: "https://pixabay.com/get/gf67eff77d63e73d19c6a00c17c2080ca5df8cfe4cb3fd6cdf05b076f55ebebc032cb058d6f276df44b2afa63d28d16b5e839fcb27b8de38fb9a41bc1205274a0_1280.jpg",
              imageAlt: "Home insulation package materials"
            },
            {
              id: "window-package",
              name: "Energy Window Package",
              price: "Starting at $4,999",
              imageSrc: "https://pixabay.com/get/gb7ab785cd532c5400131383c8bd9b6c7563f078c9f1fca0a8eb626c7288b598cf6fb2bf740ed696e2ef85d37a11c0db13fd170ee91bbcbe79f912767883c20db_1280.jpg",
              imageAlt: "Energy efficient window replacement"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Flexible Financing Options"
          description="Choose the payment plan that works best for your budget"
          tag="Pricing"
          tagIcon={DollarSign}
          textboxLayout="default"
          animationType="slide-up"
          plans={[
            {
              id: "cash-discount",
              badge: "Best Value",
              badgeIcon: Sparkles,
              price: "Pay in Full",
              subtitle: "Get maximum savings with cash payment",
              features: [
                "15% cash discount",
                "No financing fees",
                "Immediate installation",
                "Extended warranty"
              ]
            },
            {
              id: "financing-option",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "$0 Down",
              subtitle: "Easy monthly payments available",
              features: [
                "No money down",
                "Low monthly payments",
                "Government incentives included",
                "Quick approval process"
              ]
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Proven Results"
          description="Our track record speaks for itself in customer satisfaction and energy savings"
          tag="Results"
          tagIcon={TrendingUp}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            {
              id: "customers-served",
              value: "10K+",
              title: "homes served",
              description: "Satisfied customers across the region",
              icon: Home
            },
            {
              id: "energy-saved",
              value: "35%",
              title: "average savings",
              description: "Reduction in monthly energy bills",
              icon: TrendingDown
            },
            {
              id: "years-experience",
              value: "12",
              title: "years experience",
              description: "Trusted expertise in energy solutions",
              icon: Award
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Meet Our Energy Experts"
          description="Certified professionals dedicated to helping you save energy and money"
          tag="Our Team"
          tagIcon={Users}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          members={[
            {
              id: "sarah-johnson",
              name: "Sarah Johnson",
              role: "Senior Energy Consultant",
              imageSrc: "https://pixabay.com/get/g19a7a84a21f690e47d21f9a8a8df8f56a9f777e8f6be73e1cb9ab6dd9e4521e326bcb592be2003253719c78d12a4048cdab0d19409b043a333b930d4db67ee26_1280.jpg",
              imageAlt: "Sarah Johnson, Senior Energy Consultant"
            },
            {
              id: "mike-rodriguez",
              name: "Mike Rodriguez",
              role: "Solar Specialist",
              imageSrc: "https://pixabay.com/get/g3ccfdc2f13ceb1e3f7b00f0be927d3ed3631c64877fdce9b065401483564af9c62e565cd4f584208fe054871a05a95c3941ace1030dff0e3ff04324e109247b8_1280.jpg",
              imageAlt: "Mike Rodriguez, Solar Specialist"
            },
            {
              id: "jennifer-kim",
              name: "Jennifer Kim",
              role: "Home Efficiency Expert",
              imageSrc: "https://pixabay.com/get/g9b87ad2639d909149c50b4f56ba4321d9dc4ad15103ffbe825cfb10c1927a4a7cc995e46435008ebddfed6818eaec28e282230a905066cfa8a2224d94918923e_1280.jpg",
              imageAlt: "Jennifer Kim, Home Efficiency Expert"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real feedback from homeowners who've transformed their energy efficiency"
          tag="Testimonials"
          tagIcon={MessageSquare}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "David Chen",
              role: "Homeowner",
              company: "Sacramento, CA",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g83efcc8a796b163d2be05e144359aad869f9694f38b89632d7811592d8c22f03905acfba0fcd005babe214bb13af4ffa19406baa61911328d6b1b568f982ff8c_1280.jpg",
              imageAlt: "David Chen testimonial"
            },
            {
              id: "2",
              name: "Maria Garcia",
              role: "Property Owner",
              company: "Phoenix, AZ",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g82c9c37c30be189d17c6ed192be98d7e5c92857f44ce8bbacb0545685eaf4125f67a71062d7444dbdec9eefd0e5f3496b8fdd37ad82f79d7df9a5640a36ce832_1280.jpg",
              imageAlt: "Maria Garcia testimonial"
            },
            {
              id: "3",
              name: "Robert Taylor",
              role: "Business Owner",
              company: "Denver, CO",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gc55785ce2e94fccef0aba758b5d33c11247109c6ac862e3526e26cbafe4dd00706a51a9a668461863c679791c48eb7c23f5897f676658503e7b82c51a5ca0de9_1280.jpg",
              imageAlt: "Robert Taylor testimonial"
            },
            {
              id: "4",
              name: "Lisa Anderson",
              role: "Family Homeowner",
              company: "Austin, TX",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gdd70d634783c27e2882687c065807f2595ae34ff5041b133e2a757cc9df9b419f00d3584a4bfd331c6d4a3ad201f909b89a7b7b02556266951665e8bedeb61a4_1280.jpg",
              imageAlt: "Lisa Anderson testimonial"
            },
            {
              id: "5",
              name: "James Wilson",
              role: "Homeowner",
              company: "Portland, OR",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gd5eb1fcc3a58f3e57a7635e409a7e0f6246400f8ee5601f15cca69e37dcbb281c1c3f4b320f1e628ddf549563632b6d2ee5a0258fa0806eea69ce4e14540867b_1280.jpg",
              imageAlt: "James Wilson testimonial"
            },
            {
              id: "6",
              name: "Angela Martinez",
              role: "Property Manager",
              company: "Las Vegas, NV",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g7f69750dac9ddf22ecb776b11215277640b32bcab9340a5054431db28588b61afd3c8e2c105519ea8f4d9a6c6b0788411e3704d623b92c38e3ed13d6d8c86d96_1280.jpg",
              imageAlt: "Angela Martinez testimonial"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted Partners & Certifications"
          description="We work with leading organizations to ensure quality and reliability"
          tag="Partners"
          tagIcon={Award}
          textboxLayout="default"
          logos={[
            "https://pixabay.com/get/gd918441b91531503a00fc3815ae03f7d1b7033aa22adf717abdcfd715f383c2ba0c1e0e6dfa9cafec886797dbe9a9f88_1280.jpg",
            "https://pixabay.com/get/g9c678af9f7c16db0839826a4a66740a02cdc2bae5932c7bad21f155eb730586ada6768a53c653c1c757613bbba8792a8a85fc06eb2b7bd04fc9446db1b6fb5f2_1280.jpg",
            "https://pixabay.com/get/g7a5e678159e3f1ff9c6bc2fb01764317c10efb2b575125622fc620e66afd5ea32042be430b7c7db08f688b96d1209f6b5c57811cb1fa41d527740f6182f048d9_1280.jpg",
            "https://pixabay.com/get/geae94c2211ad9a7df3519e1bddb7e5ad48b524a3b96ea148ac83a341c5b14e93522f68421cf9b661a87481161b65a945fda0bbdc841c53e2281d0a9d0d6d71f2_1280.jpg",
            "https://pixabay.com/get/g7573ddbe964c5c27dfef718afde28a27cd100d94a44162152761586203a647d80fe0aee4c3a7990629f1f34fa024250865e32377c7cac35e236fe3425c0685be_1280.jpg",
            "https://pixabay.com/get/g78fb27219761aa99b68ace4e51834b53b63d8d81b1966860a42c28028a0710b12d17afabba739fece92af33d228deac7ffc90364aa0a6593805239c1a9091d33_1280.jpg",
            "https://pixabay.com/get/gf0ea0a9fd6411ed533fcf98ab7c954f64410eeb8bc4181d1ad831bfb62b09cc848e2c4f3b85cc83bcc7e5f61da95dbe23c49521bb113671aac6982414d7b558e_1280.jpg"
          ]
          speed={50}
          showCard={true}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Energy Efficiency Insights"
          description="Expert tips and guides for maximizing your home's energy performance"
          tag="Blog"
          tagIcon={BookOpen}
          textboxLayout="default"
          animationType="slide-up"
          blogs={[
            {
              id: "1",
              category: "Energy Tips",
              title: "10 Ways to Reduce Your Energy Bill This Winter",
              excerpt: "Discover simple and effective methods to lower your heating costs and stay warm all season long",
              imageSrc: "https://pixabay.com/get/g03c9c59413e485dfa0ce6830ca8d5859210c325b6103ae501e5b2a6d1fb0d81e3b55f9420a0b3bf875e8fb596afa351eea6b21ed73f2e6d286dfdf82c82fa24d_1280.jpg",
              imageAlt: "Home energy efficiency tips",
              authorName: "Sarah Johnson",
              authorAvatar: "https://pixabay.com/get/g19a7a84a21f690e47d21f9a8a8df8f56a9f777e8f6be73e1cb9ab6dd9e4521e326bcb592be2003253719c78d12a4048cdab0d19409b043a333b930d4db67ee26_1280.jpg",
              date: "Dec 15, 2024"
            },
            {
              id: "2",
              category: "Solar Guide",
              title: "Solar Panel Benefits: Is It Worth the Investment?",
              excerpt: "Complete guide to understanding solar panel costs, savings, and long-term benefits for your home",
              imageSrc: "https://pixabay.com/get/g19144a23d4841bd5ac71813d659743f6e63629fdd038891080adee2d275dd9c634c3df7d0acca36c2ab6c975f29a245c28325ddfcb93f65da0cd083845d9f9cf_1280.jpg",
              imageAlt: "Solar panel benefits guide",
              authorName: "Mike Rodriguez",
              authorAvatar: "https://pixabay.com/get/g3ccfdc2f13ceb1e3f7b00f0be927d3ed3631c64877fdce9b065401483564af9c62e565cd4f584208fe054871a05a95c3941ace1030dff0e3ff04324e109247b8_1280.jpg",
              date: "Dec 10, 2024"
            },
            {
              id: "3",
              category: "Home Improvement",
              title: "Insulation Guide: Which Type is Right for You?",
              excerpt: "Expert breakdown of different insulation types and how to choose the best option for your climate",
              imageSrc: "https://pixabay.com/get/g80758c1ce5caa759fe8cdf77c0340b9a8d73660849305f052fafa84cf078fb4987262a83ee2caa50ba4cd381d3a6048435a00d1671800b14170ec4b4c2c61321_1280.jpg",
              imageAlt: "Home insulation guide",
              authorName: "Jennifer Kim",
              authorAvatar: "https://pixabay.com/get/g9b87ad2639d909149c50b4f56ba4321d9dc4ad15103ffbe825cfb10c1927a4a7cc995e46435008ebddfed6818eaec28e282230a905066cfa8a2224d94918923e_1280.jpg",
              date: "Dec 5, 2024"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Get Your Free Energy Assessment"
          description="Schedule a no-obligation consultation with one of our certified energy experts. We'll visit your home and provide personalized recommendations."
          buttonText="Schedule Assessment"
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "address", type: "text", placeholder: "Home Address", required: true }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your energy concerns or questions...",
            rows: 4,
            required: false
          }}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="EcoShield"
          columns={[
            {
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Services", href: "services" },
                { label: "Why Choose EcoShield", href: "about" }
              ]
            },
            {
              items: [
                { label: "Solar Installation", href: "services" },
                { label: "Insulation Upgrades", href: "services" },
                { label: "Energy Windows", href: "services" }
              ]
            },
            {
              items: [
                { label: "Get Quote", href: "contact" },
                { label: "Schedule Assessment", href: "contact" },
                { label: "Contact Support", href: "contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}