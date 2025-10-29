import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shayankiet@gmail.com",
      link: "mailto:shayankiet@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+92 316 255 1841",
      link: "tel:+923162551841",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Block-Q, North Nazimabad, Karachi",
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">
          Get In Touch
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <Card className="gradient-card border-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-center">
                Let's work together on your next project
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {contactInfo.map((item, index) => (
                  <div 
                    key={index}
                    className="flex flex-col items-center text-center p-6 rounded-lg bg-secondary/50 hover:bg-secondary transition-smooth"
                  >
                    <div className="p-3 rounded-full bg-primary/10 mb-4">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                      {item.label}
                    </h3>
                    {item.link ? (
                      <a 
                        href={item.link}
                        className="text-foreground hover:text-primary transition-smooth"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="text-center pt-4">
                <Button 
                  size="lg" 
                  className="transition-smooth hover:scale-105"
                  onClick={() => window.location.href = 'mailto:shayankiet@gmail.com'}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Send Email
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
