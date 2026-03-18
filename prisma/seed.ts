import { PrismaClient } from '../src/generated/prisma/client';
import { Status } from '../src/generated/prisma/client';
import { PrismaLibSql } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSql({ url: process.env.DATABASE_URL! });

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.application.deleteMany();

  await prisma.application.createMany({
    data: [
      {
        company: 'Google',
        role: 'Software Engineer',
        url: 'https://careers.google.com/jobs/results/123456-software-engineer/',
        salaryRange: '$100k-$150k',
        status: Status.APPLIED,
        appliedAt: new Date('2024-01-15'),
        notes: 'Applied through referral from John Doe.',
      },
      {
        company: 'Facebook',
        role: 'Frontend Developer',
        url: 'https://www.facebook.com/careers/jobs/654321-frontend-developer/',
        salaryRange: '$90k-$130k',
        status: Status.INTERVIEWING,
        appliedAt: new Date('2024-02-10'),
        notes: 'Had a phone screen, waiting for next steps.',
      },
      {
        company: 'Amazon',
        role: 'Data Scientist',
        url: 'https://www.amazon.jobs/en/jobs/789012-data-scientist/',
        salaryRange: '$110k-$160k',
        status: Status.REJECTED,
        appliedAt: new Date('2024-03-05'),
        notes: 'Received a rejection email after the onsite interview.',
      },
      {
        company: 'Microsoft',
        role: 'Cloud Engineer',
        url: 'https://careers.microsoft.com/us/en/job/345678-cloud-engineer/',
        salaryRange: '$120k-$170k',
        status: Status.OFFER,
        appliedAt: new Date('2024-04-01'),
        notes: 'Received an offer, currently negotiating salary.',
      },
      {
        company: 'Apple',
        role: 'iOS Developer',
        url: 'https://jobs.apple.com/en-us/details/901234-ios-developer/',
        salaryRange: '$130k-$180k',
        status: Status.SAVED,
        notes: 'Applied through Apple\'s career portal, waiting for response.',
      },
      {
        company: 'Netflix',
        role: 'Backend Developer',
        url: 'https://jobs.netflix.com/en/jobs/567890-backend-developer/',
        salaryRange: '$140k-$190k',
        status: Status.SCREENING,
        appliedAt: new Date('2024-06-10'),
        notes: 'Had a technical interview, waiting for feedback.',
      },
      {
        company: 'Tesla',
        role: 'Autonomous Vehicle Engineer',
        url: 'https://www.tesla.com/careers/job/234567-autonomous-vehicle-engineer/',
        salaryRange: '$150k-$200k',
        status: Status.WITHDRAWN,
        appliedAt: new Date('2024-05-20'),
        notes: 'Applied through Tesla\'s career site, waiting for response.',
      }
    ],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


