"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { TabsContent } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { FileJson } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'

function ApiAgentSettings({selectedNode,updateFormData}:any) {
    const [formData, setFormData] = useState({
        name: '',
        method:'',
        url: '',
        apikey: '',
        includeApiKey: true,
        bodyParams: ''
    })

    useEffect(() => {
        // selectedNode?.data?.settings && setFormData(selectedNode?.data?.settings)
        if (selectedNode?.data?.settings) {
    setFormData(selectedNode.data.settings);
  }
    }, [selectedNode])

    const handleChange = (key: string, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [key]:value
        }))
    }

    const onSave =() => {
        console.log(formData);
        updateFormData(formData);
        toast.success("API Agent settings Updated!");
    }

  return (
    <div>
      <h2 className='font-bold'>API Agent</h2>
      <p className='text-gray-500 mt-1'>Call an external API endpoint with your chosen method</p>
      <div className='mt-3 space-y-1'>
        <Label>Name</Label>
        <Input placeholder='API Agent Name' 
        value={formData?.name}
        onChange={(event)=>handleChange('name',event.target.value)}/>
      </div>
      <div className='mt-3 space-y-1'>
        <Label>Request Method</Label>
        <Select 
        value={formData?.method}
        onValueChange={(value)=>handleChange('method',value)}>
        <SelectTrigger>
            <SelectValue placeholder="Select Method"></SelectValue>
        </SelectTrigger>
        <SelectContent>
            <SelectItem value='get'>GET</SelectItem>
            <SelectItem value='post'>POST</SelectItem>
        </SelectContent>
        </Select>
      </div>
       {/* <div className='mt-3 flex justify-between items-center'>
              <Label>Model</Label>
              <Select 
              value={formData?.model}
              onValueChange={(value)=>handleChange('model',value)}>
              <SelectTrigger>
                  <SelectValue placeholder="gemini flash 1.5"></SelectValue>
              </SelectTrigger>
              <SelectContent>
                  <SelectItem value='gemini-flash-1.5'>Gemini Flash 1.5</SelectItem>
                  <SelectItem value='gemini-pro-1.5'>Gemini Pro 1.5</SelectItem>
                  <SelectItem value='gemini-pro-2.0'>Gemini Pro 2.0</SelectItem>
              </SelectContent>
              </Select>
            </div> */}
      <div className='mt-3 space-y-1'>
        <Label>API URL</Label>
        <Input placeholder='https://api.example.com/data' 
        value={formData?.url}
        onChange={(event)=>handleChange('url',event.target.value)}/>
      </div>
       <div className='mt-3 flex justify-between items-center'>
        <Label>Include API Key</Label>
        <Switch checked={formData?.includeApiKey} onCheckedChange={(checked)=>handleChange('includeApiKey',checked)}
        />
      </div>
      {formData.includeApiKey && (
  <div className='mt-3 space-y-1'>
    <Label>API Key</Label>
    <Input
      placeholder='Enter API Key'
      value={formData?.apikey}
      onChange={(e) => handleChange('apikey', e.target.value)}
      type='password'
    />
  </div>
)}
        {formData.method === 'post' && (
  <>
    <div className='mt-3 space-y-2'>
      <Label>Body Parameters (JSON)</Label>
      <Textarea
        placeholder='{"param1":"value","param2":"value2"}'
        value={formData?.bodyParams}
        onChange={(e) => handleChange('bodyParams', e.target.value)}
        className='max-w-[300px] mt-1'
      />
    </div>

    <div className='mt-3 text-sm p-1 flex gap-2 items-center'>
      Add Body Params
      <FileJson className='h-3 w-3' />
    </div>
  </>
)}
      <Button className='w-full mt-5' onClick={onSave}>Save</Button> </div>
  )
}

export default ApiAgentSettings
