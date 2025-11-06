import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Code, Database, ShieldCheck } from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ChatWidget from '@/components/chat-widget';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  {
    icon: <Code className="h-10 w-10 text-primary" />,
    title: 'Web Development',
    description: 'We build modern, responsive, and high-performance websites tailored to your business needs. From static sites to complex web applications.',
    image: PlaceHolderImages.find(p => p.id === 'web-development'),
  },
  {
    icon: <Database className="h-10 w-10 text-primary" />,
    title: 'Data Cleaning & Analytics',
    description: 'Transform your raw data into actionable insights. We offer comprehensive data cleaning, processing, and analytics services to help you make informed decisions.',
    image: PlaceHolderImages.find(p => p.id === 'data-analytics'),
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Cyber & Networking',
    description: 'Protect your digital assets with our expert consultancy. We provide robust cybersecurity solutions and network management to keep your business secure and connected.',
    image: PlaceHolderImages.find(p => p.id === 'cyber-security'),
  },
];

const pricingTiers = [
  {
    name: 'Starter',
    price: 'R150',
    description: 'For small businesses and startups.',
    features: ['1 Website', 'Basic Analytics', 'Email Support', 'Limited Chat Support'],
    isFeatured: false,
  },
  {
    name: 'Business',
    price: 'R500',
    description: 'For growing businesses.',
    features: ['5 Websites', 'Advanced Analytics', 'Priority Email Support', 'Full Chat Support', 'Monthly Reports'],
    isFeatured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large-scale applications.',
    features: ['Unlimited Websites', 'Full Data Suite', '24/7 Dedicated Support', 'On-demand Consultancy', 'Custom Integrations'],
    isFeatured: false,
  },
];

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-robot');
const aboutImage = PlaceHolderImages.find(p => p.id === 'about-team');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 max-w-4xl px-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              KellyTech Solutions
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8">
              Where quality and design are friends forever.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="#pricing">Get Started</a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#services">Our Services</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">What We Offer</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Detailed solutions for web development, data, and security to elevate your business.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl bg-card">
                  {service.image && (
                     <div className="relative h-48 w-full">
                       <Image src={service.image.imageUrl} alt={service.title} fill className="object-cover" data-ai-hint={service.image.imageHint} />
                     </div>
                  )}
                  <CardHeader className="flex flex-row items-center gap-4">
                    {service.icon}
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">Learn More</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* About Us Section */}
        <section id="about" className="py-16 md:py-24 bg-card">
          <div className="container mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold">About KellyTech</h2>
                 <p className="mt-4 text-muted-foreground text-lg">
                  We are a passionate team of developers, analysts, and security experts dedicated to delivering top-tier digital solutions. Our mission is to empower businesses of all sizes by merging innovative technology with exceptional design.
                </p>
                <p className="mt-4 text-muted-foreground">
                   Founded on the principle that quality and aesthetics are inseparable, we strive to create products that are not only functional and secure but also beautiful and intuitive to use.
                </p>
                <Button className="mt-6" size="lg" asChild><Link href="#pricing">Contact Us</Link></Button>
              </div>
               <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-xl">
                 {aboutImage && <Image src={aboutImage.imageUrl} alt="Our Team" fill className="object-cover" data-ai-hint={aboutImage.imageHint} />}
               </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Subscription Plans</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Choose a plan that fits your business. All plans start with a free consultation.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {pricingTiers.map((tier) => (
                <Card key={tier.name} className={tier.isFeatured ? 'border-primary ring-2 ring-primary shadow-2xl bg-card' : 'shadow-md bg-card'}>
                  <CardHeader className="text-center p-6">
                    {tier.isFeatured && (
                       <div className="text-sm font-bold uppercase text-primary tracking-widest mb-2">Most Popular</div>
                    )}
                    <CardTitle className="text-2xl">{tier.name}</CardTitle>
                    <CardDescription>{tier.description}</CardDescription>
                     <div className="mt-4">
                        <span className="text-4xl font-bold">{tier.price}</span>
                        {tier.name !== 'Enterprise' && <span className="text-muted-foreground">/month</span>}
                     </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <ul className="space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <Check className="h-5 w-5 text-green-500" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="p-6">
                    <Button className="w-full" variant={tier.isFeatured ? 'default' : 'outline'}>
                      Get Started
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ChatWidget />
      <Footer />
    </div>
  );
}
