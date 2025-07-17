import React from "react";
import { Input } from "../../components/input";
import { Textarea } from "../../components/textarea";
import { Button } from "../../components/button";

const IssueModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Add Issue</h2>
          <button onClick={onClose} className="text-gray-500 text-2xl">&times;</button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Name</label>
            <Input name="issueName" placeholder="Enter issue name" />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Summary</label>
            <Textarea name="issueDescription" placeholder="Enter description" rows={3} />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="button" onClick={onClose}>
              Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueModal;
