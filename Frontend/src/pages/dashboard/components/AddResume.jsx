import React, { useState } from "react";
import { CopyPlus, Loader } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createNewResume } from "@/Services/resumeAPI";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function AddResume() {
  const [isDialogOpen, setOpenDialog] = useState(false);
  const [resumetitle, setResumetitle] = useState("");
  const [loading, setLoading] = useState(false);
  const Navigate = useNavigate();

  const createResume = async () => {
    if (!resumetitle) return;
    setLoading(true);
    const data = { data: { title: resumetitle, themeColor: "#000000" } };

    try {
      const res = await createNewResume(data);
      Navigate(`/dashboard/edit-resume/${res.data.resume._id}`);
    } catch (error) {
      console.error("Error creating resume:", error);
    } finally {
      setLoading(false);
      setResumetitle("");
      setOpenDialog(false);
    }
  };

  return (
    <>
      <motion.div
        className="p-14 py-24 flex items-center justify-center border-2 bg-gradient-to-tr from-green-100 to-green-200 rounded-xl h-[380px] cursor-pointer shadow-md hover:scale-105 hover:shadow-xl transition-all duration-300 transform-gpu"
        onClick={() => setOpenDialog(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <CopyPlus className="w-12 h-12 text-green-600" />
        </motion.div>
      </motion.div>

      <Dialog open={isDialogOpen} onOpenChange={setOpenDialog}>
        <DialogContent setOpenDialog={setOpenDialog}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-800">
              Make a Professional Resume
            </DialogTitle>
            <DialogDescription className="text-gray-600 mt-2">
              Provide a title for your new resume
              <Input
                className="my-3 bg-white/80 placeholder-gray-400 focus:ring-2 focus:ring-green-300 rounded-md"
                type="text"
                placeholder="Ex: Backend Developer Resume"
                value={resumetitle}
                onChange={(e) => setResumetitle(e.target.value.trimStart())}
              />
            </DialogDescription>

            <div className="flex justify-end gap-2 mt-4">
              <Button
                variant="outline"
                onClick={() => setOpenDialog(false)}
                className="hover:bg-gray-100 transition"
              >
                Cancel
              </Button>
              <Button
                onClick={createResume}
                disabled={!resumetitle || loading}
                className="bg-gradient-to-r from-green-400 to-green-500 text-white hover:scale-105 transition transform flex items-center gap-2"
              >
                {loading ? <Loader className="animate-spin" /> : "Build Resume"}
              </Button>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AddResume;
