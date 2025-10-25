'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormXIISchema, FormXIIData } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { FormActions } from './FormActions';
import { ConfirmationModal } from './ConfirmationModal';
import { useNotificationStore } from '@/store/notification-store';
import { toast } from 'sonner';

interface ClassXIIFormProps {
  onSubmit?: (data: FormXIIData) => Promise<void>;
}

const secularClasses = [
  'OVER AGED',
  'SUNDAY SCHOOL TEACHER',
  'POST GRADUATE',
  'DIPLOMA',
  '12',
  '11',
  '10',
  '9',
  '8',
  'OTHERS'
];

export function ClassXIIForm({ onSubmit }: ClassXIIFormProps) {
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showNotification } = useNotificationStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
    getValues,
  } = useForm<FormXIIData>({
    resolver: zodResolver(FormXIISchema),
    defaultValues: {
      previousExamYear: new Date().getFullYear(),
    },
  });

  const dob = watch('dob');

  const handleFormSubmit = () => {
    setShowModal(true);
  };

  const handleConfirmSubmit = async () => {
    const data = getValues();
    setIsSubmitting(true);

    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
      }

      showNotification('Registration Successful!', 'success');
      toast.success('Registration Successful!');
      reset();
      setShowModal(false);
    } catch {
      showNotification('Submission Failed. Please try again.', 'error');
      toast.error('Submission Failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    reset();
  };

  const handleModalClose = () => {
    setShowModal(false);
  };

  const handleEditForm = () => {
    setShowModal(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Personal Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="studentName">Student Name *</Label>
              <Input
                id="studentName"
                {...register('studentName')}
                placeholder="Enter student name"
              />
              {errors.studentName && (
                <p className="text-sm text-red-600 mt-1">{errors.studentName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Date of Birth *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !dob && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dob ? format(dob, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dob}
                    onSelect={(date) => setValue('dob', date || new Date())}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {errors.dob && (
                <p className="text-sm text-red-600 mt-1">{errors.dob.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Gender *</Label>
            <RadioGroup
              onValueChange={(value) => setValue('gender', value as 'MALE' | 'FEMALE')}
              className="flex gap-6 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="MALE" id="male" />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="FEMALE" id="female" />
                <Label htmlFor="female">Female</Label>
              </div>
            </RadioGroup>
            {errors.gender && (
              <p className="text-sm text-red-600 mt-1">{errors.gender.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="houseName">House Name or Flat Name *</Label>
              <Input
                id="houseName"
                {...register('houseName')}
                placeholder="Enter house/flat name"
              />
              {errors.houseName && (
                <p className="text-sm text-red-600 mt-1">{errors.houseName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="place">Place *</Label>
              <Input
                id="place"
                {...register('place')}
                placeholder="Enter place"
              />
              {errors.place && (
                <p className="text-sm text-red-600 mt-1">{errors.place.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Academic Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Academic Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="totalMarksHalfYearly">Total Marks (Half-Yearly Examination) *</Label>
              <Input
                id="totalMarksHalfYearly"
                type="number"
                {...register('totalMarksHalfYearly', { valueAsNumber: true })}
                placeholder="Enter total marks"
              />
              {errors.totalMarksHalfYearly && (
                <p className="text-sm text-red-600 mt-1">{errors.totalMarksHalfYearly.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Secular Class *</Label>
              <Select onValueChange={(value) => setValue('secularClass', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select secular class" />
                </SelectTrigger>
                <SelectContent>
                  {secularClasses.map((cls) => (
                    <SelectItem key={cls} value={cls}>
                      {cls}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.secularClass && (
                <p className="text-sm text-red-600 mt-1">{errors.secularClass.message}</p>
              )}
            </div>
          </div>

          {/* Class X Information */}
          <div className="border-t pt-4">
            <h4 className="text-md font-semibold mb-4">Class X Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="regNoClassX">Registration Number of Class X *</Label>
                <Input
                  id="regNoClassX"
                  {...register('regNoClassX')}
                  placeholder="Enter Class X registration number"
                />
                {errors.regNoClassX && (
                  <p className="text-sm text-red-600 mt-1">{errors.regNoClassX.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="yearPassingClassX">Year of Passing Class X *</Label>
                <Input
                  id="yearPassingClassX"
                  type="number"
                  {...register('yearPassingClassX', { valueAsNumber: true })}
                  placeholder="Enter year of passing"
                />
                {errors.yearPassingClassX && (
                  <p className="text-sm text-red-600 mt-1">{errors.yearPassingClassX.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Class XI Information */}
          <div className="border-t pt-4">
            <h4 className="text-md font-semibold mb-4">Class XI Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="regNoClassXI">Registration Number of Class XI *</Label>
                <Input
                  id="regNoClassXI"
                  {...register('regNoClassXI')}
                  placeholder="Enter Class XI registration number"
                />
                {errors.regNoClassXI && (
                  <p className="text-sm text-red-600 mt-1">{errors.regNoClassXI.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="yearAppearingClassXI">Year of Appearing Class XI *</Label>
                <Input
                  id="yearAppearingClassXI"
                  type="number"
                  {...register('yearAppearingClassXI', { valueAsNumber: true })}
                  placeholder="Enter year of appearing"
                />
                {errors.yearAppearingClassXI && (
                  <p className="text-sm text-red-600 mt-1">{errors.yearAppearingClassXI.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Previous Exam Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Have you written the 12th class exam before?</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="previousExamRegisterNumber">If Yes, specify Register number</Label>
              <Input
                id="previousExamRegisterNumber"
                {...register('previousExamRegisterNumber')}
                placeholder="Enter register number"
              />
              {errors.previousExamRegisterNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.previousExamRegisterNumber.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="previousExamYear">If Yes, specify Year</Label>
              <Input
                id="previousExamYear"
                type="number"
                {...register('previousExamYear', { valueAsNumber: true })}
                placeholder="Enter exam year"
              />
              {errors.previousExamYear && (
                <p className="text-sm text-red-600 mt-1">{errors.previousExamYear.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Contact Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="Enter email address"
              />
              {errors.email && (
                <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobileNumber">Mobile Number *</Label>
              <Input
                id="mobileNumber"
                {...register('mobileNumber')}
                placeholder="Enter 10-digit mobile number"
              />
              {errors.mobileNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.mobileNumber.message}</p>
              )}
            </div>
          </div>
        </div>

        <FormActions onSubmit={handleSubmit(handleFormSubmit)} onReset={handleReset} isSubmitting={isSubmitting} />
      </form>

      <ConfirmationModal
        isOpen={showModal}
        onClose={handleModalClose}
        onConfirm={handleConfirmSubmit}
        onEdit={handleEditForm}
        data={getValues()}
        isSubmitting={isSubmitting}
      />
    </>
  );
}