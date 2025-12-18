import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash2, LoaderCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import SimpeRichTextEditor from "@/components/custom/SimpeRichTextEditor";
import { useDispatch } from "react-redux";
import { addResumeData } from "@/features/resume/resumeFeatures";
import { toast } from "sonner";
import { useParams } from "react-router-dom";
import { updateThisResume } from "@/Services/resumeAPI";
import { motion } from "framer-motion";

const formFields = {
  projectName: "",
  techStack: "",
  projectSummary: "",
};

function Project({ resumeInfo, setEnabledNext, setEnabledPrev }) {
  const [projectList, setProjectList] = useState(resumeInfo?.projects || []);
  const [loading, setLoading] = useState(false);
  const { resume_id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(addResumeData({ ...resumeInfo, projects: projectList }));
  }, [projectList]);

  const addProject = () => setProjectList([...projectList, formFields]);

  const removeProject = (index) => {
    setProjectList(projectList.filter((_, i) => i !== index));
  };

  const handleChange = (e, index) => {
    setEnabledNext(false);
    setEnabledPrev(false);
    const { name, value } = e.target;
    const updated = [...projectList];
    updated[index] = { ...updated[index], [name]: value };
    setProjectList(updated);
  };

  const handleRichTextEditor = (value, name, index) => {
    const updated = [...projectList];
    updated[index] = { ...updated[index], [name]: value };
    setProjectList(updated);
  };

  const onSave = () => {
    setLoading(true);
    const data = { data: { projects: projectList } };
    if (resume_id) {
      updateThisResume(resume_id, data)
        .then(() => toast("Resume Updated", "success"))
        .catch((error) => toast(error.message, "error"))
        .finally(() => {
          setEnabledNext(true);
          setEnabledPrev(true);
          setLoading(false);
        });
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{ backgroundColor: "#EBF4DD" }}
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl backdrop-blur-lg bg-white/60 border border-white/30 rounded-2xl shadow-2xl p-6"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Projects
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Add details about your projects
        </p>

        {projectList.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="border border-gray-200 rounded-xl p-4 mb-5 shadow-sm bg-white/80"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xl font-semibold text-gray-700">
                Project {index + 1}
              </h3>
              <Button
                variant="outline"
                className="text-red-500 hover:bg-red-100"
                onClick={() => removeProject(index)}
              >
                <Trash2 />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <AnimatedInput
                label="Project Name"
                name="projectName"
                value={project.projectName}
                onChange={(e) => handleChange(e, index)}
              />
              <AnimatedInput
                label="Tech Stack / Company"
                name="techStack"
                value={project.techStack}
                placeholder="React, Node.js, MongoDB..."
                onChange={(e) => handleChange(e, index)}
              />
              <div className="col-span-2">
                <SimpeRichTextEditor
                  index={index}
                  defaultValue={project.projectSummary}
                  onRichTextEditorChange={(value) =>
                    handleRichTextEditor(value, "projectSummary", index)
                  }
                  resumeInfo={resumeInfo}
                />
              </div>
            </div>
          </motion.div>
        ))}

        <div className="flex justify-between mt-4">
          <Button
            onClick={addProject}
            variant="outline"
            className="text-green-600 hover:bg-green-100"
          >
            + Add Project
          </Button>
          <Button onClick={onSave} className="bg-green-400 text-white hover:scale-105 transition">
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
    className="flex flex-col"
    initial={{ opacity: 0, y: 5 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <label className="text-gray-700 font-medium text-sm mb-1">{label}</label>
    <Input
      {...props}
      className="bg-white/90 placeholder-gray-400 focus:ring-2 focus:ring-green-300"
    />
  </motion.div>
);

export default Project;
