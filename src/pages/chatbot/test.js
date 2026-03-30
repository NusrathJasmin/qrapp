import React, { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { authAxios } from '../../axiosInstance';
import { toast } from 'react-toastify';
import Spinner from '../../components/HelperComponents/spinner';
import { useNavigate } from 'react-router-dom';

const TestPage = () => {
    const [waitingForAxios, setWaitingForAxios] = useState(false);
    const navigate=useNavigate()
    
  const {
    register,
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      tag: '',
      context: '',
      patterns: [{ id: Date.now(), text: '' }],  
      responses: [{ id: Date.now(), text: '' }]  
    }
  });

  const {
    fields: patternFields,
    append: appendPattern,
    remove: removePattern
  } = useFieldArray({
    control,
    name: 'patterns'
  });

  const {
    fields: responseFields,
    append: appendResponse,
    remove: removeResponse
  } = useFieldArray({
    control,
    name: 'responses'
  });

  const onSubmit = (data) => {
    console.log(data);
    const transformedData = {
      tag: data.tag,
      context: data.context,
      patterns: data.patterns.map(pattern => ({ text: pattern.text })), 
      responses: data.responses.map(response => ({ text: response.text.replace(/\s+/g, ' ').trim() }))  
  };
    setWaitingForAxios(true)
    authAxios
    .post("/api/qrcode_contact_app/intents", transformedData)
    .then((res) => {
      toast.success("Data saved.");
      setWaitingForAxios(false);
      navigate("/taglist")
    })
    .catch((error) => {
      setWaitingForAxios(false);
      toast.error(error);
    });

  };

  
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl mx-auto space-y-6 bg-gray-800 p-8 rounded-lg shadow-xl">
        <div className="space-y-4">
          {/* Tag Input */}
          <div>
            <label className="block text-gray-300 mb-2">Tag *</label>
            <input
              {...register('tag', { required: 'Tag is required' })}
              className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            {errors.tag && (
              <span className="text-red-500 text-sm mt-1">{errors.tag.message}</span>
            )}
          </div>

          {/* Context Input */}
          <div>
            <label className="block text-gray-300 mb-2">Context (Optional)</label>
            <input
              {...register('context')}
              className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Patterns Section */}
          <div>
            <label className="block text-gray-300 mb-2">Patterns</label>
            {patternFields.map((field, index) => (
              <div key={field.id} className="mb-2 relative">
                <textarea
                  {...register(`patterns.${index}.text`, { 
                    required: 'Pattern text is required' 
                  })}
                  className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  rows="2"
                />
                <input 
                  type="hidden" 
                  {...register(`patterns.${index}.id`)} 
                />
                {patternFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePattern(index)}
                    className="absolute -right-2 -top-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                  >
                    ×
                  </button>
                )}
                {errors.patterns?.[index]?.text && (
                  <span className="text-red-500 text-sm mt-1">
                    {errors.patterns[index].text.message}
                  </span>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => appendPattern({ id: Date.now(), text: '' })}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Add Pattern
            </button>
          </div>

          {/* Responses Section */}
          <div>
            <label className="block text-gray-300 mb-2">Responses</label>
            {responseFields.map((field, index) => (
              <div key={field.id} className="mb-2 relative">
                <textarea
                  {...register(`responses.${index}.text`, { 
                    required: 'Response text is required' 
                  })}
                  className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  rows="2"
                />
                <input 
                  type="hidden" 
                  {...register(`responses.${index}.id`)} 
                />
                {responseFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeResponse(index)}
                    className="absolute -right-2 -top-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                  >
                    ×
                  </button>
                )}
                {errors.responses?.[index]?.text && (
                  <span className="text-red-500 text-sm mt-1">
                    {errors.responses[index].text.message}
                  </span>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => appendResponse({ id: Date.now(), text: '' })}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Add Response
            </button>
          </div>
        </div>

          <button
            type="submit"
            className="w-1/2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            {waitingForAxios ? <Spinner /> : "Submit"}
          </button>
        
      </form>
    </div>
  );
};

export default TestPage;