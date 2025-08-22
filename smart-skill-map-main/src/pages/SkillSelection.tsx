import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../lib/firebase";
import { doc, setDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Brain, Search, ArrowRight, Code, Palette, MessageCircle, TrendingUp, Camera, Music } from "lucide-react";


const SkillSelection = () => {
  const navigate = useNavigate();
  const [selectedSkill, setSelectedSkill] = useState("");
  const [selectedSubskills, setSelectedSubskills] = useState<string[]>([]);
  const [focusSkill, setFocusSkill] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const skills = [
    { id: "coding", name: "Coding", icon: Code, color: "from-blue-500 to-cyan-500" },
    { id: "design", name: "Design", icon: Palette, color: "from-purple-500 to-pink-500" },
    { id: "communication", name: "Communication", icon: MessageCircle, color: "from-green-500 to-emerald-500" },
    { id: "marketing", name: "Marketing", icon: TrendingUp, color: "from-orange-500 to-red-500" },
    { id: "photography", name: "Photography", icon: Camera, color: "from-indigo-500 to-purple-500" },
    { id: "music", name: "Music", icon: Music, color: "from-pink-500 to-rose-500" }
  ];

  const subskillsMap: Record<string, string[]> = {
    coding: ["Python", "JavaScript", "React", "Node.js", "Java", "C++", "Go", "Rust"],
    design: ["UI/UX Design", "Graphic Design", "Web Design", "Brand Design", "Illustration", "3D Design"],
    communication: ["Public Speaking", "Writing", "Presentation", "Negotiation", "Leadership", "Team Building"],
    marketing: ["Digital Marketing", "Content Marketing", "SEO", "Social Media", "Email Marketing", "Analytics"],
    photography: ["Portrait", "Landscape", "Street Photography", "Product Photography", "Editing", "Lighting"],
    music: ["Guitar", "Piano", "Vocals", "Music Production", "Songwriting", "Audio Engineering"]
  };

  const handleSkillSelect = (skill: string) => {
    setSelectedSkill(skill);
    setSelectedSubskills([]);
    setFocusSkill("");
  };

  const handleSubskillToggle = (subskill: string) => {
    setSelectedSubskills(prev =>
      prev.includes(subskill)
        ? prev.filter(s => s !== subskill)
        : [...prev, subskill]
    );
  };

  const filteredSkills = skills.filter(skill =>
    skill.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canProceed = selectedSkill && selectedSubskills.length > 0 && focusSkill;

  // 🔥 Save user choices to Firestore

const handleGenerateRoadmap = async () => {
  const user = auth.currentUser;
  if (!user) {
    alert("Please login first!");
    return;
  }

  const userRef = doc(db, "users", user.uid);

  // ✅ Save latest skill selection inside user profile
  await setDoc(
    userRef,
    {
      skills: {
        selectedSkill,
        selectedSubskills,
        focusSkill,
      },
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  // ✅ Also push a roadmap record in subcollection
  const roadmapRef = collection(db, "users", user.uid, "roadmap");
  await addDoc(roadmapRef, {
    skill: selectedSkill,
    subskills: selectedSubskills,
    focus: focusSkill,
    createdAt: serverTimestamp(),
    status: "generated",
  });

  navigate("/roadmap");
};


  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-6 py-4 flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            SkillPath
          </span>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Step 1 of 3</span>
              <span className="text-sm font-medium text-muted-foreground">Building Your Path</span>
            </div>
            <div className="w-full bg-muted/30 rounded-full h-2">
              <div className="bg-gradient-primary h-2 rounded-full w-1/3 transition-all duration-500" />
            </div>
          </div>

          {/* Step 1: Skill Selection */}
          <Card className="p-8 mb-8 bg-gradient-card border-border/50">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold">Choose Your Skill Domain</h1>
                <p className="text-muted-foreground">
                  What area would you like to develop expertise in?
                </p>
              </div>

              {/* Search */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Skills Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSkills.map((skill) => (
                  <Card
                    key={skill.id}
                    className={`p-6 cursor-pointer transition-all duration-300 border-2 hover:shadow-card ${
                      selectedSkill === skill.id
                        ? "border-primary shadow-glow"
                        : "border-border/50 hover:border-primary/50"
                    }`}
                    onClick={() => handleSkillSelect(skill.id)}
                  >
                    <div className="text-center space-y-3">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${skill.color} rounded-xl flex items-center justify-center mx-auto`}
                      >
                        <skill.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold">{skill.name}</h3>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Card>

          {/* Step 2: Subskill Selection */}
          {selectedSkill && (
            <Card className="p-8 mb-8 bg-gradient-card border-border/50 animate-slide-up">
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-bold">Select Specific Areas</h2>
                  <p className="text-muted-foreground">
                    Choose the specific {skills.find((s) => s.id === selectedSkill)?.name.toLowerCase()} skills you want to focus on
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 justify-center">
                  {subskillsMap[selectedSkill]?.map((subskill) => (
                    <Badge
                      key={subskill}
                      variant={selectedSubskills.includes(subskill) ? "default" : "outline"}
                      className={`px-4 py-2 text-sm cursor-pointer transition-all duration-200 ${
                        selectedSubskills.includes(subskill)
                          ? "bg-gradient-primary text-primary-foreground shadow-glow"
                          : "hover:bg-primary/10"
                      }`}
                      onClick={() => handleSubskillToggle(subskill)}
                    >
                      {subskill}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {/* Step 3: Focus Selection */}
          {selectedSubskills.length > 0 && (
            <Card className="p-8 mb-8 bg-gradient-card border-border/50 animate-slide-up">
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-bold">What Do You Want to Learn First?</h2>
                  <p className="text-muted-foreground">
                    Pick one area to start your learning journey
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  <Label htmlFor="focus-skill" className="text-base font-medium">
                    Primary Focus
                  </Label>
                  <Select value={focusSkill} onValueChange={setFocusSkill}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Choose your starting point" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedSubskills.map((subskill) => (
                        <SelectItem key={subskill} value={subskill}>
                          {subskill}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          )}

          {/* Generate Button */}
          {canProceed && (
            <div className="text-center animate-slide-up">
              <Button
                size="lg"
                className="px-12 py-6 text-lg shadow-elegant animate-glow"
                onClick={handleGenerateRoadmap}
              >
                Generate My Learning Roadmap
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillSelection;
