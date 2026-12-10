import Image from "next/image";
import Link from "next/link";
import { HomeLink } from "./HomeLink";
import { serviceHref, services } from "@/content/services";
import { contactNavItem, navItems, type NavItem } from "@/content/site";
import { MobileNav } from "./MobileNav";
import { ServicesMenu } from "./ServicesMenu";
import { ButtonLink } from "./ui/Button";

/** «Dienstleistungen» erhält die drei Unterseiten als Unterpunkte. */
const navigation: NavItem[] = navItems.map((item) =>
  item.href === "/#dienstleistungen"
    ? {
        ...item,
        children: services.map((service) => ({
          label: service.title,
          description: service.navDescription,
          href: serviceHref(service.slug),
          image: service.image.src,
        })),
      }
    : item,
);

export function Header() {
  return (
    // relative z-40: Kopfzeile und Dropdown liegen immer über dem Hero-Bild.
    <header className="relative z-40 border-b border-line bg-white">
      <div className="page-container relative flex h-64 items-center md:h-72 lg:h-[calc(var(--spacing)*80)]">
        {/* Logo freigestellt (transparenter Hintergrund), darum funktioniert es auf Hell und Dunkel. */}
        <HomeLink className="block w-[148px] md:w-[168px] lg:w-[calc(var(--spacing)*196)]">
          <Image
            src="/images/polysol-logo-transparent.png"
            alt="PolySol GmbH – zur Startseite"
            width={1200}
            height={210}
            priority
            sizes="(min-width: 1024px) 196px, 168px"
            className="block h-auto w-full select-none"
            draggable={false}
          />
        </HomeLink>

        <nav aria-label="Hauptnavigation" className="nav-reveal ml-auto hidden lg:block">
          <ul className="flex items-center gap-[calc(var(--spacing)*32)]">
            {navigation.map((item) =>
              item.children ? (
                <ServicesMenu key={item.href} item={item} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="type-nav text-ink underline-offset-6 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li>
              <ButtonLink href={contactNavItem.href} size="sm" tone="accent" arrow={false}>
                {contactNavItem.label}
              </ButtonLink>
            </li>
          </ul>
        </nav>

        <MobileNav items={[...navigation, contactNavItem]} />
      </div>
    </header>
  );
}
