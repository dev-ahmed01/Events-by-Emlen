import { PrismaClient } from "@prisma/client";
import { SERVICES } from "../src/content/services";
import { CLIENTS } from "../src/content/clients";
import { FAQS } from "../src/content/faqs";
import { SITE } from "../src/content/site";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Events by Emlen database…");

  // Site settings (single row)
  await prisma.siteSetting.upsert({
    where: { key: "default" },
    update: {},
    create: {
      key: "default",
      brandName: SITE.brandName,
      footerTagline: SITE.footerTagline,
      contactEmail: SITE.contactEmail,
      contactPhone: SITE.contactPhone,
      address: SITE.address,
      socialLinks: SITE.socialLinks,
      copyrightText: SITE.copyrightText,
    },
  });

  // Services
  for (const s of SERVICES) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {
        name: s.name, menuLabel: s.menuLabel, shortDesc: s.shortDesc, fullDesc: s.fullDesc,
        included: s.included, process: s.process, seoTitle: s.seoTitle, seoDesc: s.seoDesc, order: s.order,
      },
      create: {
        slug: s.slug, name: s.name, menuLabel: s.menuLabel, shortDesc: s.shortDesc, fullDesc: s.fullDesc,
        included: s.included, process: s.process, seoTitle: s.seoTitle, seoDesc: s.seoDesc, order: s.order,
      },
    });
  }

  // Client logos
  let order = 0;
  for (const c of CLIENTS) {
    const existing = await prisma.clientLogo.findFirst({ where: { name: c.name } });
    if (existing) {
      await prisma.clientLogo.update({ where: { id: existing.id }, data: { website: c.website, altText: c.altText, order } });
    } else {
      await prisma.clientLogo.create({ data: { name: c.name, website: c.website, altText: c.altText, logoAsset: c.logoAsset, order } });
    }
    order += 1;
  }

  // FAQs
  let fo = 0;
  for (const f of FAQS) {
    const existing = await prisma.faq.findFirst({ where: { question: f.q } });
    if (existing) {
      await prisma.faq.update({ where: { id: existing.id }, data: { answer: f.a, category: f.category, order: fo } });
    } else {
      await prisma.faq.create({ data: { question: f.q, answer: f.a, category: f.category, order: fo } });
    }
    fo += 1;
  }

  console.log(`Seeded ${SERVICES.length} services, ${CLIENTS.length} clients, ${FAQS.length} FAQs.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
