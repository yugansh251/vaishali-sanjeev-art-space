import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Instagram, Facebook, Mail, MapPin } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (submitter?.value !== 'email') {
      const whatsappMessage = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
      const whatsappUrl = `https://wa.me/919323469824?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setIsSubmitting(true);

    try {
      const serviceId = 'service_2yobiqo';
      const templateId = 'template_m5itn1t';
      const publicKey = 'Nw2zTEMeSmK2VBWNL';

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: 'vaishaliandsanjeev@gmail.com'
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      toast({
        title: "Success!",
        description: "Your email was sent successfully.",
      });

      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Error",
        description: "Your email could not be sent. Please try again or use Send Message to contact us on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section-padding bg-white" id="contact">
      <div className="portfolio-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-sans font-semibold mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Mail className="w-5 h-5 text-portfolio-blue mt-1" />
                <div>
                  <h4 className="font-medium">Email</h4>
                  <p className="text-gray-600">vaishaliandsanjeev@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-portfolio-blue mt-1" />
                <div>
                  <h4 className="font-medium">Address</h4>
                  <p className="text-gray-600">16/a, mihishad chs gulab view lane . Dr. C.g. Road , near cubic mall , Chembur 400074</p>
                </div>
              </div>
            </div>
            
            <h3 className="text-2xl font-sans font-semibold mt-12 mb-6">Follow Vaishali & Sanjeev</h3>
            
            <div className="flex space-x-6">
              <a href="https://www.instagram.com/p/DKgqXkDthf6lfcM2oRhiDzazVhol3P3r4fFcPI0/?igsh=MWwzZXVyZDg1YnltZw==" target="_blank" rel="noopener noreferrer" className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow border border-gray-100 hover:border-portfolio-blue/20">
                <Instagram className="w-5 h-5 text-portfolio-blue" />
              </a>
              
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow border border-gray-100 hover:border-portfolio-blue/20">
                <Facebook className="w-5 h-5 text-portfolio-blue" />
              </a>
            </div>
          </div>
          
          <div>
            <form onSubmit={handleSubmit} className="bg-portfolio-lightGray p-8 rounded-lg shadow-md">
              <div className="mb-6">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-portfolio-blue focus:border-transparent" />
              </div>
              
              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-portfolio-blue focus:border-transparent" />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea id="message" name="message" rows={4} required value={formData.message} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-portfolio-blue focus:border-transparent" />
              </div>
              
              <div className="flex flex-col gap-3">
                <Button type="submit" name="channel" value="whatsapp" className="w-full bg-portfolio-blue hover:bg-portfolio-darkBlue text-white" disabled={isSubmitting}>
                  Send Message
                </Button>
                <p className="text-sm text-gray-600">Opens WhatsApp with your message ready. Tap Send there.</p>
                <Button type="submit" name="channel" value="email" variant="outline" className="w-full" disabled={isSubmitting}>
                  <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                  {isSubmitting ? "Sending Email..." : "Send Email"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
