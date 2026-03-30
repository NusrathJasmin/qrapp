import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";

const EditForm = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const data = location.state?.rowData;
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        id: data.id,
        tag: data.tag,
        context: data.context,
        patterns: data.patterns.map((pattern) => ({ id: pattern.id, text: pattern.text })),
        responses: data.responses.map((response) => ({ id: response.id, text: response.text }))
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handlePatternChange = (index, value) => {
        const updatedPatterns = [...formData.patterns];
        updatedPatterns[index].text = value;
        setFormData({ ...formData, patterns: updatedPatterns });
    };

    const handleResponseChange = (index, value) => {
        const updatedResponses = [...formData.responses];
        updatedResponses[index].text = value;
        setFormData({ ...formData, responses: updatedResponses });
    };

    const addPattern = () => {
        setFormData({
            ...formData,
            patterns: [...formData.patterns, { text: '' }] 
        });
    };

    const addResponse = () => {
        setFormData({
            ...formData,
            responses: [...formData.responses, { text: '' }] 
        });
    };

    const removePattern = (index) => {
        if (formData.patterns.length > 1) {
            const updatedPatterns = formData.patterns.filter((_, i) => i !== index);
            setFormData({ ...formData, patterns: updatedPatterns });
        }
    };

    const removeResponse = (index) => {
        if (formData.responses.length > 1) {
            const updatedResponses = formData.responses.filter((_, i) => i !== index);
            setFormData({ ...formData, responses: updatedResponses });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Transform data before sending
        const transformedData = {
            id: formData.id,
            tag: formData.tag,
            context: formData.context,
            patterns: formData.patterns.map(pattern => ({
                ...(pattern.id && { id: pattern.id }),
                text: pattern.text
            })),
            responses: formData.responses.map(response => ({
                ...(response.id && { id: response.id }), 
                text: response.text.replace(/\s+/g, ' ').trim()
            }))
        };

        try {
            await authAxios.patch(`/api/qrcode_contact_app/intents/${formData.id}`, transformedData);
            toast.success("Updated successfully!");
            navigate(-1);
        } catch (error) {
            toast.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 p-6">
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6 bg-gray-800 p-8 rounded-lg shadow-xl">
                {/* Tag Input */}
                <div>
                    <label className="block text-gray-300 mb-2">Tag *</label>
                    <input
                        type="text"
                        name="tag"
                        value={formData.tag}
                        onChange={handleInputChange}
                        className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        required
                    />
                </div>

                {/* Context Input */}
                <div>
                    <label className="block text-gray-300 mb-2">Context (Optional)</label>
                    <textarea
                        name="context"
                        value={formData.context}
                        onChange={handleInputChange}
                        className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        rows="2"
                    />
                </div>

                {/* Patterns Section */}
                <div>
                    <label className="block text-gray-300 mb-2">Patterns</label>
                    {formData.patterns.map((pattern, index) => (
                        <div key={pattern.id} className="mb-2 relative">
                            <textarea
                                value={pattern.text}
                                onChange={(e) => handlePatternChange(index, e.target.value)}
                                className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                rows="2"
                            />
                            {formData.patterns.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removePattern(index)}
                                    className="absolute -right-2 -top-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addPattern}
                        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                        Add Pattern
                    </button>
                </div>

                {/* Responses Section */}
                <div>
                    <label className="block text-gray-300 mb-2">Responses</label>
                    {formData.responses.map((response, index) => (
                        <div key={response.id} className="mb-2 relative">
                            <textarea
                                value={response.text}
                                onChange={(e) => handleResponseChange(index, e.target.value)}
                                className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                rows="2"
                            />
                            {formData.responses.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeResponse(index)}
                                    className="absolute -right-2 -top-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addResponse}
                        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                        Add Response
                    </button>
                </div>

                <div className="flex space-x-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-1/2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors disabled:bg-green-800 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="w-1/2 bg-gray-600 text-white py-2 rounded-md hover:bg-gray-700 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditForm;