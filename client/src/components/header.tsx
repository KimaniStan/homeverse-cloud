import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Home, Phone } from "lucide-react";
import logoImage from "@assets/1__2_-removebg-preview_1768737993923.png";

export function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY <= 10) {
            setIsVisible(true);
          } else if (currentScrollY > lastScrollY.current + 5) {
            setIsVisible(false);
          } else if (currentScrollY < lastScrollY.current - 5) {
            setIsVisible(true);
          }
          lastScrollY.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("touchmove", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchmove", handleScroll);
    };
  }, []);

  const navigation = [
    { name: "Buy", href: "/buy" },
    { name: "Sell", href: "/sell" },
    { name: "Rent", href: "/rent" },
    { name: "Leasing", href: "/leasing" },
    { name: "Property Management", href: "/property-management" },
    { name: "Contact", href: "/contact" },
  ];

  const isActiveLink = (href: string) => {
    if (href.includes("?")) {
      const [path, query] = href.split("?");
      return location.includes(path) && location.includes(query);
    }
    return location === href;
  };

  const showHeader = isVisible || isHovering;

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 h-4 z-[60]"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      />
      <header
        className={`bg-white shadow-sm border-b border-gray-100 fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-32">
            <div className="flex items-center">
              <Link href="/" className="flex-shrink-0">
                <div className="flex items-center">
                  <img 
                    src={logoImage} 
                    alt="Home Verse Estates"
                    className="h-44 w-auto"
                  />
                </div>
              </Link>
            </div>

            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      isActiveLink(item.href)
                        ? "text-neutral-900"
                        : "text-neutral-500 hover:text-primary"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="hidden md:block">
              <a href="tel:+254745018144">
                <Button className="bg-primary text-white hover:bg-emerald-700">
                  <Phone className="mr-2" size={16} />
                  Call Now
                </Button>
              </a>
            </div>

            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <nav className="flex flex-col space-y-4 mt-8">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`text-left px-4 py-2 text-sm font-medium transition-colors ${
                          isActiveLink(item.href)
                            ? "text-neutral-900 bg-neutral-100"
                            : "text-neutral-500 hover:text-primary"
                        } rounded-md`}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <a href="tel:+254745018144">
                      <Button className="bg-primary text-white hover:bg-emerald-700 mt-4 mx-4">
                        <Phone className="mr-2" size={16} />
                        Call Now
                      </Button>
                    </a>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      <div className="h-32" />
    </>
  );
}
