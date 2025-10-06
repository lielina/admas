export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  date: string
  author: string
  authorRole: string
  image: string
  readTime: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "empowering-youth-through-skills-training",
    title: "Empowering Youth Through Skills Training: Success Stories from Bahir Dar",
    excerpt:
      "Discover how our vocational training programs are transforming the lives of young people in Bahir Dar, equipping them with marketable skills and entrepreneurial mindsets.",
    category: "Skills Development",
    date: "March 15, 2024",
    author: "AHYDA Team",
    authorRole: "Program Coordinators",
    image: "/ethiopian-youth-learning-vocational-skills.jpg",
    readTime: "5 min read",
    content: `
      <p>In the heart of Bahir Dar, a transformation is taking place. Young people who once faced uncertain futures are now equipped with marketable skills, entrepreneurial mindsets, and the confidence to build successful careers.</p>

      <h2>The Challenge</h2>
      <p>Ethiopia's youth population faces significant challenges in accessing quality vocational training and employment opportunities. Many young people lack the technical skills demanded by today's job market, leading to high unemployment rates and limited economic mobility.</p>

      <h2>Our Approach</h2>
      <p>AHYDA's skills training programs take a holistic approach to youth empowerment. We don't just teach technical skills—we build confidence, foster entrepreneurship, and create pathways to sustainable employment.</p>

      <p>Our programs include:</p>
      <ul>
        <li><strong>Technical Skills Training:</strong> Hands-on instruction in high-demand fields including carpentry, tailoring, electronics repair, and computer skills</li>
        <li><strong>Business Development:</strong> Entrepreneurship training, business planning, and financial literacy</li>
        <li><strong>Soft Skills:</strong> Communication, teamwork, problem-solving, and professional development</li>
        <li><strong>Job Placement Support:</strong> Career counseling, resume building, and connections to employers</li>
      </ul>

      <h2>Success Stories</h2>
      <p><strong>Tigist's Journey:</strong> At 22, Tigist joined our tailoring program with no prior experience. Today, she runs her own successful tailoring business, employing three other young women from her community. "AHYDA didn't just teach me how to sew," she says. "They taught me how to dream big and turn those dreams into reality."</p>

      <p><strong>Dawit's Transformation:</strong> After completing our electronics repair training, Dawit secured employment at a leading electronics shop in Bahir Dar. He's now saving to open his own repair center and plans to hire graduates from AHYDA's program.</p>

      <h2>Impact by the Numbers</h2>
      <p>Since launching our skills training programs:</p>
      <ul>
        <li>Over 500 young people have completed vocational training</li>
        <li>78% of graduates are employed or running their own businesses</li>
        <li>150+ small businesses have been launched by program alumni</li>
        <li>Average income increase of 250% for program participants</li>
      </ul>

      <h2>Looking Forward</h2>
      <p>We're expanding our programs to reach more young people across Ethiopia. With support from partners and donors, we're developing new training tracks in digital skills, renewable energy, and agribusiness—sectors with tremendous growth potential.</p>

      <p>Every young person deserves the opportunity to build a better future. Through skills training, mentorship, and unwavering support, AHYDA is making that future possible.</p>
    `,
  },
  {
    id: 2,
    slug: "building-resilience-mental-health-support",
    title: "Building Resilience: Mental Health Support for Ethiopian Youth",
    excerpt:
      "Learn about our psychosocial support initiatives that provide counseling, peer support groups, and mental health awareness programs to help young people overcome challenges.",
    category: "Mental Health",
    date: "March 10, 2024",
    author: "Dr. Alemayehu Tadesse",
    authorRole: "Mental Health Coordinator",
    image: "/youth-support-group-counseling-session.jpg",
    readTime: "7 min read",
    content: `
      <p>Mental health is fundamental to youth development, yet it remains one of the most overlooked aspects of youth programming in Ethiopia. AHYDA is changing that narrative through comprehensive psychosocial support services.</p>

      <h2>Understanding the Need</h2>
      <p>Young people in Ethiopia face numerous stressors: economic uncertainty, family pressures, academic challenges, and limited opportunities. Without proper support, these stressors can lead to anxiety, depression, and other mental health challenges that hinder personal development and success.</p>

      <h2>Our Mental Health Programs</h2>
      <p>AHYDA provides multi-layered mental health support designed to meet young people where they are:</p>

      <h3>Individual Counseling</h3>
      <p>Our trained counselors provide confidential, one-on-one support for young people dealing with personal challenges. We use evidence-based approaches adapted to the Ethiopian cultural context.</p>

      <h3>Peer Support Groups</h3>
      <p>We facilitate peer-led support groups where young people can share experiences, build connections, and learn from one another in a safe, supportive environment. These groups have proven particularly effective in reducing isolation and building resilience.</p>

      <h3>Mental Health Awareness</h3>
      <p>We conduct workshops and campaigns to reduce stigma around mental health, educate communities about mental wellness, and promote help-seeking behaviors.</p>

      <h3>Crisis Intervention</h3>
      <p>Our team provides immediate support for young people in crisis, with referral pathways to specialized services when needed.</p>

      <h2>Breaking the Stigma</h2>
      <p>One of our biggest challenges—and successes—has been addressing the stigma surrounding mental health in Ethiopian communities. Through community dialogues, family engagement, and youth advocacy, we're creating spaces where mental health can be discussed openly and without shame.</p>

      <h2>Real Impact</h2>
      <p>The results speak for themselves:</p>
      <ul>
        <li>Over 800 young people have accessed counseling services</li>
        <li>25 active peer support groups across Bahir Dar</li>
        <li>90% of participants report improved coping skills</li>
        <li>Significant reduction in reported anxiety and depression symptoms</li>
      </ul>

      <h2>A Holistic Approach</h2>
      <p>Mental health support isn't separate from our other programs—it's integrated throughout. Whether a young person is in skills training, civic engagement activities, or entrepreneurship programs, mental health support is always available.</p>

      <p>We believe that true empowerment requires addressing the whole person. By supporting mental health alongside skills development and economic opportunity, we're helping young people build resilient, fulfilling lives.</p>
    `,
  },
  {
    id: 3,
    slug: "civic-engagement-youth-leading-change",
    title: "Civic Engagement: Youth Leading Community Change",
    excerpt:
      "Explore how young leaders are driving positive change in their communities through civic participation, advocacy campaigns, and grassroots initiatives.",
    category: "Civic Engagement",
    date: "March 5, 2024",
    author: "Meron Bekele",
    authorRole: "Civic Engagement Director",
    image: "/youth-community-leadership-meeting.jpg",
    readTime: "6 min read",
    content: `
      <p>Young people aren't just the leaders of tomorrow—they're the changemakers of today. Through AHYDA's civic engagement programs, youth across Ethiopia are taking active roles in shaping their communities and advocating for positive change.</p>

      <h2>Why Civic Engagement Matters</h2>
      <p>When young people are engaged in civic life, entire communities benefit. Youth bring fresh perspectives, innovative solutions, and boundless energy to addressing local challenges. Civic engagement also builds critical skills in leadership, advocacy, and democratic participation.</p>

      <h2>Our Civic Engagement Programs</h2>

      <h3>Youth Leadership Training</h3>
      <p>We provide comprehensive leadership development that covers:</p>
      <ul>
        <li>Community organizing and mobilization</li>
        <li>Advocacy and campaign planning</li>
        <li>Public speaking and communication</li>
        <li>Collaborative problem-solving</li>
        <li>Democratic values and civic responsibility</li>
      </ul>

      <h3>Community Action Projects</h3>
      <p>Youth participants identify local issues and design projects to address them. Recent projects include:</p>
      <ul>
        <li>Environmental cleanup campaigns</li>
        <li>Youth-led health awareness initiatives</li>
        <li>Community library establishment</li>
        <li>Sports and recreation programs for children</li>
        <li>Anti-violence advocacy campaigns</li>
      </ul>

      <h3>Youth Councils and Forums</h3>
      <p>We support the formation of youth councils that serve as platforms for young people to voice concerns, propose solutions, and engage with local government and community leaders.</p>

      <h2>Spotlight: The Clean Water Campaign</h2>
      <p>When youth participants in our program identified water access as a critical issue in their neighborhood, they didn't just complain—they took action. They conducted community surveys, documented the problem, and presented findings to local officials.</p>

      <p>Their advocacy led to the installation of three new water points serving over 500 families. More importantly, it demonstrated the power of youth voice and collective action.</p>

      <h2>Building Democratic Culture</h2>
      <p>Our civic engagement work goes beyond individual projects. We're helping to build a culture of democratic participation where young people understand their rights, responsibilities, and power to effect change.</p>

      <p>Through workshops on governance, human rights, and civic responsibility, we're nurturing a generation of informed, engaged citizens who will strengthen Ethiopia's democratic institutions.</p>

      <h2>Impact and Reach</h2>
      <ul>
        <li>Over 1,000 young people trained in civic leadership</li>
        <li>50+ community action projects implemented</li>
        <li>15 active youth councils established</li>
        <li>Partnerships with 10 local government offices</li>
      </ul>

      <h2>The Future of Youth Civic Engagement</h2>
      <p>We're expanding our civic engagement programs to include digital advocacy, policy analysis, and youth-led research. As Ethiopia continues its democratic journey, young people will play a crucial role in shaping the nation's future.</p>

      <p>At AHYDA, we're committed to ensuring that youth have the skills, platforms, and support they need to be effective agents of positive change in their communities and beyond.</p>
    `,
  },
  {
    id: 4,
    slug: "partnership-spotlight-collaborating-for-impact",
    title: "Partnership Spotlight: Collaborating for Greater Impact",
    excerpt:
      "Meet our partners and learn how strategic collaborations with NGOs, government agencies, and private sector organizations amplify our impact across Ethiopia.",
    category: "Partnerships",
    date: "February 28, 2024",
    author: "AHYDA Team",
    authorRole: "Partnership Development",
    image: "/partnership-handshake-collaboration.png",
    readTime: "4 min read",
    content: `
      <p>No organization can tackle complex social challenges alone. At AHYDA, we believe in the power of partnership to amplify impact, share resources, and create sustainable solutions for youth empowerment.</p>

      <h2>Our Partnership Philosophy</h2>
      <p>We seek partnerships that are:</p>
      <ul>
        <li><strong>Collaborative:</strong> Built on mutual respect and shared decision-making</li>
        <li><strong>Strategic:</strong> Aligned with our mission and complementary to our strengths</li>
        <li><strong>Sustainable:</strong> Designed for long-term impact, not short-term gains</li>
        <li><strong>Youth-Centered:</strong> Always prioritizing the needs and voices of young people</li>
      </ul>

      <h2>Types of Partnerships</h2>

      <h3>Government Partnerships</h3>
      <p>We work closely with local government offices, including the Youth and Sports Bureau and the Education Office, to align our programs with national youth development priorities and ensure sustainability.</p>

      <h3>NGO Collaborations</h3>
      <p>We partner with local and international NGOs to share best practices, coordinate services, and avoid duplication of efforts. These partnerships allow us to refer youth to specialized services and create comprehensive support networks.</p>

      <h3>Private Sector Engagement</h3>
      <p>Businesses play a crucial role in our skills training and employment programs. We partner with companies to:</p>
      <ul>
        <li>Identify in-demand skills</li>
        <li>Provide internship and apprenticeship opportunities</li>
        <li>Offer job placement for program graduates</li>
        <li>Support entrepreneurship through mentorship and resources</li>
      </ul>

      <h3>Academic Institutions</h3>
      <p>Universities and research institutions help us evaluate our programs, conduct needs assessments, and stay current with best practices in youth development.</p>

      <h2>Featured Partners</h2>

      <h3>Bahir Dar University</h3>
      <p>Our partnership with Bahir Dar University provides access to research expertise, volunteer support, and opportunities for program evaluation and improvement.</p>

      <h3>Local Business Association</h3>
      <p>Through this partnership, we've connected over 200 youth with employment opportunities and secured mentorship for young entrepreneurs.</p>

      <h3>International Youth Foundation</h3>
      <p>This partnership has enabled us to access global best practices in youth development and secure funding for program expansion.</p>

      <h2>Partnership Impact</h2>
      <p>Our collaborative approach has yielded significant results:</p>
      <ul>
        <li>3x increase in program reach through partner networks</li>
        <li>Access to specialized services for youth with complex needs</li>
        <li>Improved program quality through shared learning</li>
        <li>Greater sustainability through diversified funding and support</li>
      </ul>

      <h2>Becoming a Partner</h2>
      <p>We're always seeking new partnerships that can enhance our impact. Whether you're a government agency, NGO, business, or academic institution, we welcome conversations about collaboration.</p>

      <p>Potential partnership opportunities include:</p>
      <ul>
        <li>Program co-design and implementation</li>
        <li>Resource sharing and capacity building</li>
        <li>Research and evaluation</li>
        <li>Advocacy and policy influence</li>
        <li>Funding and in-kind support</li>
      </ul>

      <p>Together, we can create lasting change for Ethiopia's youth. If you're interested in partnering with AHYDA, we'd love to hear from you.</p>
    `,
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts
}
