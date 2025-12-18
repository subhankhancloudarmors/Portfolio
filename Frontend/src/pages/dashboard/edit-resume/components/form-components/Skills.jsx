import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoaderCircle } from "lucide-react";
import { useDispatch } from "react-redux";
import { addResumeData } from "@/features/resume/resumeFeatures";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { updateThisResume } from "@/Services/resumeAPI";
import { motion } from "framer-motion";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";

function Skills({ resumeInfo }) {
  const [skillsList, setSkillsList] = React.useState(
    resumeInfo?.skills || [{ name: "", rating: 0 }]
  );
  const [loading, setLoading] = React.useState(false);
  const dispatch = useDispatch();
  const { resume_id } = useParams();

  useEffect(() => {
    dispatch(addResumeData({ ...resumeInfo, skills: skillsList }));
  }, [skillsList]);

  const AddNewSkills = () => setSkillsList([...skillsList, { name: "", rating: 0 }]);
  const RemoveSkills = () => setSkillsList((list) => list.slice(0, -1));

  const handleChange = (index, key, value) => {
    const list = [...skillsList];
    list[index] = { ...list[index], [key]: value };
    setSkillsList(list);
  };

  const onSave = async () => {
    setLoading(true);
    const data = { data: { skills: skillsList } };
    if (resume_id) {
      try {
        await updateThisResume(resume_id, data);
        toast("Resume Updated", "success");
      } catch (error) {
        toast(error.message, "error");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#EBF4DD" }}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl backdrop-blur-lg bg-white/60 border border-white/30 rounded-2xl shadow-2xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Skills</h2>
        <p className="text-center text-gray-600 mb-6">
          Add your top professional key skills
        </p>

        {skillsList.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/80 border border-gray-200 rounded-xl p-4 shadow hover:shadow-lg transition-shadow duration-200"
          >
            <AnimatedInput
              label="Skill Name"
              value={item.name}
              onChange={(e) => handleChange(index, "name", e.target.value)}
            />
            <div className="flex items-center gap-2">
              <label className="text-gray-700 font-medium">Rating</label>
              <Rating
                style={{ maxWidth: 120 }}
                value={item.rating}
                onChange={(v) => handleChange(index, "rating", v)}
              />
            </div>
          </motion.div>
        ))}

        <div className="flex justify-between mt-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={AddNewSkills}
              className="text-primary hover:bg-primary/10"
            >
              + Add More
            </Button>
            <Button
              variant="outline"
              onClick={RemoveSkills}
              className="text-red-500 hover:bg-red-100"
            >
              - Remove
            </Button>
          </div>
          <Button
            disabled={loading}
            onClick={onSave}
            className="bg-gradient-to-r from-green-400 to-green-500 text-white hover:scale-105 transition transform flex items-center gap-2"
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Save"}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

const AnimatedInput = ({ label, ...props }) => (
  <motion.div
    whileFocus={{ scale: 1.02 }}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col w-full"
  >
    <label className="text-gray-800/90 mb-1 font-medium">{label}</label>
    <Input
      {...props}
      className="bg-white/80 placeholder-gray-400 focus:ring-2 focus:ring-green-300"
    />
  </motion.div>
);

export default Skills;
