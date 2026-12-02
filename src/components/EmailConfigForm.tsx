import React, { useState, useEffect } from 'react';
import { X, Mail } from 'lucide-react';

interface EmailConfig {
  smtpHost: string;
  smtpPort: string;
  smtpUser: string;
  smtpPassword: string;
  fromEmail: string;
  toEmail: string;
}

interface EmailConfigFormProps {
  config?: EmailConfig | null;
  onSubmit: (configData: EmailConfig) => void;
  onCancel: () => void;
}

const EmailConfigForm: React.FC<EmailConfigFormProps> = ({ config, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<EmailConfig>({
    smtpHost: '',
    smtpPort: '587',
    smtpUser: '',
    smtpPassword: '',
    fromEmail: 'noreply@prifabit.com',
    toEmail: 'info@prifabit.com'
  });

  useEffect(() => {
    if (config) {
      setFormData(config);
    }
  }, [config]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 flex items-center">
            <Mail className="h-6 w-6 mr-2 text-blue-600" />
            Email Configuration
          </h3>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="text-lg font-semibold text-blue-900 mb-2">Email Setup Instructions</h4>
          <p className="text-blue-800 text-sm mb-2">
            Configure your SMTP settings to enable contact form email notifications. 
            Popular email providers:
          </p>
          <ul className="text-blue-800 text-sm space-y-1">
            <li><strong>Gmail:</strong> smtp.gmail.com, Port: 587 (Use App Password)</li>
            <li><strong>Outlook:</strong> smtp-mail.outlook.com, Port: 587</li>
            <li><strong>Yahoo:</strong> smtp.mail.yahoo.com, Port: 587</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="smtpHost" className="block text-sm font-medium text-gray-700 mb-2">
                SMTP Host *
              </label>
              <input
                type="text"
                id="smtpHost"
                name="smtpHost"
                required
                value={formData.smtpHost}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="smtp.gmail.com"
              />
            </div>

            <div>
              <label htmlFor="smtpPort" className="block text-sm font-medium text-gray-700 mb-2">
                SMTP Port *
              </label>
              <select
                id="smtpPort"
                name="smtpPort"
                required
                value={formData.smtpPort}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="587">587 (TLS)</option>
                <option value="465">465 (SSL)</option>
                <option value="25">25 (Non-encrypted)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="smtpUser" className="block text-sm font-medium text-gray-700 mb-2">
              SMTP Username (Email) *
            </label>
            <input
              type="email"
              id="smtpUser"
              name="smtpUser"
              required
              value={formData.smtpUser}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="your-email@gmail.com"
            />
          </div>

          <div>
            <label htmlFor="smtpPassword" className="block text-sm font-medium text-gray-700 mb-2">
              SMTP Password *
            </label>
            <input
              type="password"
              id="smtpPassword"
              name="smtpPassword"
              required
              value={formData.smtpPassword}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your email password or app password"
            />
            <p className="text-sm text-gray-500 mt-1">
              For Gmail, use an App Password instead of your regular password
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fromEmail" className="block text-sm font-medium text-gray-700 mb-2">
                From Email *
              </label>
              <input
                type="email"
                id="fromEmail"
                name="fromEmail"
                required
                value={formData.fromEmail}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="noreply@prifabit.com"
              />
              <p className="text-sm text-gray-500 mt-1">
                Email address that will appear as sender
              </p>
            </div>

            <div>
              <label htmlFor="toEmail" className="block text-sm font-medium text-gray-700 mb-2">
                To Email *
              </label>
              <input
                type="email"
                id="toEmail"
                name="toEmail"
                required
                value={formData.toEmail}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="info@prifabit.com"
              />
              <p className="text-sm text-gray-500 mt-1">
                Email address to receive contact form submissions
              </p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="text-yellow-800 font-semibold mb-2">Security Note</h4>
            <p className="text-yellow-700 text-sm">
              Your email credentials are stored locally in your browser. For production use, 
              consider using environment variables or a secure email service API.
            </p>
          </div>

          <div className="flex justify-end space-x-4 pt-6">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmailConfigForm;