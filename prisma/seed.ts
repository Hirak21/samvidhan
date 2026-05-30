import { PrismaClient } from "@prisma/client";
import { constitutionArticles } from "../src/data/constitution";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding constitution articles...");

  for (const article of constitutionArticles) {
    const { landmarkCases, ...articleData } = article;

    const created = await prisma.constitutionArticle.upsert({
      where: { articleNumber: article.articleNumber },
      update: articleData,
      create: articleData,
    });

    if (landmarkCases.length > 0) {
      for (const case_ of landmarkCases) {
        await prisma.landmarkCase.create({
          data: {
            title: case_.title,
            year: case_.year,
            summary: case_.summary,
            impact: case_.impact,
            articleId: created.id,
          },
        });
      }
    }
  }

  console.log("Seeding legal resources...");

  const resources = [
    { name: "National Human Rights Commission (NHRC)", type: "government", contact: "011-23385368", city: "New Delhi", description: "Statutory body protecting human rights in India", website: "https://nhrc.nic.in" },
    { name: "Women's Helpline", type: "helpline", contact: "1091", city: "National", description: "24x7 emergency helpline for women in distress" },
    { name: "National Legal Services Authority (NALSA)", type: "legal_aid", contact: "15100", city: "National", description: "Free legal services to eligible persons", website: "https://nalsa.gov.in" },
    { name: "Child Helpline", type: "helpline", contact: "1098", city: "National", description: "24x7 emergency helpline for children" },
    { name: "Cyber Crime Helpline", type: "helpline", contact: "1930", city: "National", description: "Report cyber crimes and online harassment" },
    { name: "Human Rights Law Network", type: "ngo", contact: "011-24374503", city: "New Delhi", description: "Legal aid and advocacy for human rights", website: "https://hrln.org" },
    { name: "Article 21 Collective", type: "ngo", contact: "020-24531784", city: "Pune", description: "Legal aid and activism for constitutional rights" },
    { name: "District Legal Services Authority (DLSA)", type: "legal_aid", city: "All Districts", description: "Free legal aid at district level - visit your district court" },
  ];

  for (const resource of resources) {
    await prisma.legalResource.create({ data: resource });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
