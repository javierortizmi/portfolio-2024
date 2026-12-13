"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BsLinkedin } from "react-icons/bs";
import { FaEnvelope } from "react-icons/fa";

import SectionHeading from "@/components/section-heading";
import { useDictionary } from "@/context/dictionary-context";
import { useSectionInView } from "@/lib/hooks";

const EMAIL = "javierortizmi@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/javierortizmi";

export default function Contact() {
  const { dictionary } = useDictionary();
  const { ref } = useSectionInView(dictionary.links[5].name);

  return (
    <motion.section
      id="contact"
      ref={ref}
      className="mb-20 sm:mb-28 scroll-mt-28 text-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <SectionHeading>{dictionary.contactData.title}</SectionHeading>
      <p className="text-gray-700 dark:text-white/80">
        {dictionary.contactData.description1}
        <Link href={`mailto:${EMAIL}`} className="underline">
          {EMAIL}
        </Link>
        {dictionary.contactData.description2}
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10 font-medium">
        <Link
          href={`mailto:${EMAIL}`}
          className="group h-12 w-56 sm:w-auto bg-gray-900 text-white px-5 py-3 flex items-center justify-center gap-2 rounded-full outline-none focus:scale-105 hover:scale-105 hover:bg-gray-950 active:scale-100 transition dark:bg-white/10"
        >
          <FaEnvelope className="opacity-70" />
          Email
        </Link>
        <Link
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 w-56 sm:w-auto bg-white px-5 py-3 flex items-center justify-center gap-2 rounded-full outline-none focus:scale-105 hover:scale-105 active:scale-100 transition borderBlack dark:bg-white/10"
        >
          <BsLinkedin className="w-4 h-4 text-[#0A66C2]" />
          LinkedIn
        </Link>
      </div>
    </motion.section>
  );
}
