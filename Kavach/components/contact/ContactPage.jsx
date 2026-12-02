import ContactHero from './ContactHero';
import ContactSidebar from './ContactSidebar';
import ContactFormCard from './ContactFormCard';
import ContactQuickShortcuts from './ContactQuickShortcuts';

/**
 * ContactPage – orchestrates the Contact Us screen inside HomeLayout.
 */
export default function ContactPage() {
  return (
    <div className="flex flex-col bg-[#F8FAFC]">
      <ContactHero />

      <section className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-12 pb-16 flex flex-col gap-10">
        {/* Main Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ContactSidebar />
          <ContactFormCard />
        </div>

        {/* Bottom FAQ Quick Shortcut Pills */}
        <ContactQuickShortcuts />
      </section>
    </div>
  );
}
