import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Amina Yusuf",
    role: "Head Baker & Founder",
    bio: "Amina started The Bakeshop out of her home kitchen, armed with her grandmother's recipes and a passion for perfection. Her dedication to quality is the heart of our bakery.",
    avatar: "/placeholder.svg"
  },
  {
    name: "Bayo Adebayo",
    role: "Pastry Chef",
    bio: "Bayo is a culinary artist who specializes in creating our stunning and delicious pastries. His creative flair and attention to detail are evident in every bite.",
    avatar: "/placeholder.svg"
  },
  {
    name: "Chidinma Okoro",
    role: "Customer Experience Manager",
    bio: "Chidinma ensures that every visit to The Bakeshop is a delightful one. Her warm smile and friendly demeanor make everyone feel right at home.",
    avatar: "/placeholder.svg"
  },
    {
    name: "David Kaggwa",
    role: "Barista & Coffee Expert",
    bio: "David is the master behind our exceptional coffee. He sources the best beans and crafts the perfect cup to complement our baked goods.",
    avatar: "/placeholder.svg"
  },
];

const Team = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-center text-primary mb-12">Meet Our Talented Team</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamMembers.map((member) => (
          <Card key={member.name} className="text-center">
            <CardHeader>
              <img src={member.avatar} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4" />
              <CardTitle className="text-xl font-bold text-primary">{member.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{member.bio}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Team;
