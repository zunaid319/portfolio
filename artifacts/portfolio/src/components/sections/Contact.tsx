import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { SiFiverr } from "react-icons/si";
import { Mail, Send, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export function Contact() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name}`);
    const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\n\nMessage:\n${values.message}`);
    window.location.href = `mailto:zunaidislam117@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your mail client...");
    form.reset();
  }

  return (
    <section className="py-24 bg-[#141414] relative border-t border-neutral-800" id="contact">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-5xl mx-auto">
          {/* Left Column: Direct Call-to-action */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3.5 h-3.5 bg-[#E50914] text-white flex items-center justify-center font-black rounded-[2px] text-[9px]">
                N
              </span>
              <span className="text-[#E50914] text-xs font-bold uppercase tracking-widest">
                Direct Contact
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 leading-tight">
              Ready to Watch Your Idea Come to Life?
            </h2>

            <p className="text-neutral-400 mb-8 text-base leading-relaxed">
              Whether you need a high-converting web platform, a scalable MVP, branding system, or career mentorship, let's start the conversation.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-center gap-3 text-neutral-300 text-sm">
                <span className="w-8 h-8 rounded-full bg-[#181818] border border-neutral-700 flex items-center justify-center text-[#E50914]">
                  <Mail className="w-4 h-4" />
                </span>
                <span>zunaidislam117@gmail.com</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
                Featured Platforms
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://www.fiverr.com/zunaidislam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#181818] border border-neutral-700 rounded-md flex items-center justify-center text-neutral-300 hover:text-white hover:border-[#E50914] hover:bg-[#E50914]/10 transition-all duration-300 shadow-md"
                  title="Fiverr Profile"
                >
                  <SiFiverr className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Netflix-styled input panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#181818] p-6 sm:p-8 rounded-lg border border-neutral-800 shadow-2xl"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span>Send a Message</span>
              <span className="text-xs text-[#E50914] font-semibold bg-[#E50914]/10 px-2 py-0.5 rounded">
                Fast Reply
              </span>
            </h3>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-400 text-xs uppercase tracking-wider font-semibold">Your Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. Alex"
                          className="bg-[#2b2b2b] border border-neutral-700 focus-visible:ring-1 focus-visible:ring-[#E50914] focus-visible:border-[#E50914] text-white rounded px-4 h-11 text-sm placeholder:text-neutral-500"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-400 text-xs uppercase tracking-wider font-semibold">Your Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="alex@example.com"
                          className="bg-[#2b2b2b] border border-neutral-700 focus-visible:ring-1 focus-visible:ring-[#E50914] focus-visible:border-[#E50914] text-white rounded px-4 h-11 text-sm placeholder:text-neutral-500"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-400 text-xs uppercase tracking-wider font-semibold">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell me about your project, timeline, or requirements..."
                          className="bg-[#2b2b2b] border border-neutral-700 focus-visible:ring-1 focus-visible:ring-[#E50914] focus-visible:border-[#E50914] text-white rounded p-4 text-sm min-h-[120px] placeholder:text-neutral-500"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#E50914] hover:bg-red-700 text-white font-bold h-12 rounded transition-all duration-200 shadow-lg active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
