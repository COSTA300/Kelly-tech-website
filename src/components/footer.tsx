import Link from 'next/link';
import { Bot, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Bot className="h-7 w-7 text-primary" />
              <span>KellyTech Solutions</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Where quality and design are friends forever.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary"><Facebook size={20} /></a>
              <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary"><Twitter size={20} /></a>
              <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary"><Linkedin size={20} /></a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">Web Development</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">Data Analytics</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">Cyber Security</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#pricing" className="text-muted-foreground hover:text-primary">Pricing</Link></li>
              <li><Link href="#pricing" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Join our newsletter</h3>
            <p className="text-muted-foreground text-sm mb-4">Stay up to date with our latest news and offers.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Enter your email" className="flex-grow bg-background" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} KellyTech Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
