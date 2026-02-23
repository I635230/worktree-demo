import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const users = [
    {
      name: "田中太郎",
      email: "tanaka@example.com",
      posts: [
        { title: "Next.js入門", content: "Next.jsの基本を解説します", published: true },
        { title: "Prismaの使い方", content: "PrismaでDBを操作する方法", published: true },
      ],
    },
    {
      name: "佐藤花子",
      email: "sato@example.com",
      posts: [
        { title: "Docker Compose活用術", content: "開発環境をDockerで構築", published: true },
      ],
    },
    {
      name: "鈴木一郎",
      email: "suzuki@example.com",
      posts: [
        { title: "git worktreeのすすめ", content: "並行開発を効率化する方法", published: false },
      ],
    },
  ];

  for (const userData of users) {
    const { posts, ...user } = userData;
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        ...user,
        posts: {
          create: posts,
        },
      },
    });
  }

  console.log("Seeding completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
