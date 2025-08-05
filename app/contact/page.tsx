import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { sendContactEmail } from '@/lib/resend';
import { ContactFormData } from '@/types';

export const metadata = {
  title: 'Contact Us - Culinary Journeys',
  description: 'Get in touch with the Culinary Journeys team. We\'d love to hear from you about your culinary adventures and recipe ideas.',
};

async function handleContactSubmission(data: ContactFormData) {
  'use server';
  
  return await sendContactEmail(data);
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-600 to-red-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Have a question, suggestion, or just want to share your culinary adventure? 
              We'd love to hear from you!
            </p>
          </div>
        </div>
      </div>

      {/* Contact Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Information */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Let's Connect
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Whether you're a fellow food enthusiast, have recipe suggestions, 
                    or business inquiries, we're here to listen.
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <Mail className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                        <p className="text-gray-600">tony@cosmicjs.com</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <MapPin className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Location</h3>
                        <p className="text-gray-600">
                          Exploring kitchens worldwide<br />
                          Based in the heart of culinary innovation
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <Phone className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Response Time</h3>
                        <p className="text-gray-600">
                          We typically respond within<br />
                          24-48 hours
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-orange-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      🍳 Love our recipes?
                    </h3>
                    <p className="text-sm text-gray-600">
                      Share your cooking adventures with us! We love seeing how our 
                      recipes come to life in your kitchen.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Send us a message
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                  
                  <ContactForm onSubmit={handleContactSubmission} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Frequently Asked Questions
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Can I submit my own recipes?
                </h3>
                <p className="text-gray-600">
                  Absolutely! We love featuring recipes from our community. 
                  Share your culinary creations with us through the contact form.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Do you offer cooking classes?
                </h3>
                <p className="text-gray-600">
                  Currently, we focus on sharing recipes and culinary stories online. 
                  However, we're always exploring new ways to connect with our community.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Can I collaborate with you?
                </h3>
                <p className="text-gray-600">
                  We're always open to collaboration opportunities with fellow food enthusiasts, 
                  chefs, and brands that align with our values.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  How often do you publish new content?
                </h3>
                <p className="text-gray-600">
                  We publish new recipes and culinary stories regularly. 
                  Follow our blog to stay updated with the latest culinary adventures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}