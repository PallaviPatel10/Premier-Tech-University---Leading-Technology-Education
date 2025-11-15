# Pipedream Integration Setup Guide

This guide will help you set up the Pipedream workflow to receive form submissions from the landing pages.

## Step-by-Step Setup

### Step 1: Create a Pipedream Account

1. Go to [https://pipedream.com](https://pipedream.com)
2. Sign up for a free account (no credit card required)
3. Verify your email address

### Step 2: Create a New Workflow

1. Click on **"New Workflow"** in the top right corner
2. Choose **"HTTP API"** as the trigger
3. Select **"POST"** as the HTTP method
4. Click **"Save"** to create the workflow

### Step 3: Get Your Webhook URL

1. After creating the workflow, Pipedream will provide you with a webhook URL
2. It will look like: `https://your-workflow-id.m.pipedream.net`
3. **Copy this URL** - you'll need it in the next step

### Step 4: Update the Frontend Code

1. Open `frontend/script.js`
2. Find this line (around line 200):
   ```javascript
   const PIPEDREAM_ENDPOINT = 'YOUR_PIPEDREAM_WEBHOOK_URL_HERE';
   ```
3. Replace `YOUR_PIPEDREAM_WEBHOOK_URL_HERE` with your actual Pipedream webhook URL:
   ```javascript
   const PIPEDREAM_ENDPOINT = 'https://your-workflow-id.m.pipedream.net';
   ```

### Step 5: Add Actions to Your Workflow (Optional but Recommended)

You can add various actions to process the form data:

#### Option A: Send Email Notification

1. Click **"+"** to add a new step
2. Search for **"Email"** and select **"Send Email"**
3. Configure:
   - **To**: Your email address
   - **Subject**: "New Lead Form Submission"
   - **Body**: Use the form data variables (e.g., `{{steps.trigger.event.body.fullName}}`)

#### Option B: Save to Google Sheets

1. Click **"+"** to add a new step
2. Search for **"Google Sheets"** and select **"Add Row"**
3. Connect your Google account
4. Select your spreadsheet and worksheet
5. Map the form fields to columns

#### Option C: Send to Slack

1. Click **"+"** to add a new step
2. Search for **"Slack"** and select **"Send Message"**
3. Connect your Slack workspace
4. Configure the message with form data

#### Option D: Save to Database

1. Click **"+"** to add a new step
2. Search for your database (PostgreSQL, MySQL, MongoDB, etc.)
3. Configure the connection and insert query

### Step 6: Test Your Integration

1. Deploy your landing page (or run locally)
2. Fill out the lead form
3. Submit the form
4. Go to your Pipedream workflow dashboard
5. Check the **"Event Stream"** to see the incoming data
6. Verify that your actions (if any) executed successfully

## Form Data Structure

The form submits the following JSON structure:

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "state": "Maharashtra",
  "course": "B.Tech Computer Science",
  "intakeYear": "2024",
  "consent": true,
  "university": "Premier Tech University",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Accessing Form Data in Pipedream

In your Pipedream workflow steps, you can access the form data using:

- `{{steps.trigger.event.body.fullName}}` - Full name
- `{{steps.trigger.event.body.email}}` - Email address
- `{{steps.trigger.event.body.phone}}` - Phone number
- `{{steps.trigger.event.body.state}}` - State
- `{{steps.trigger.event.body.course}}` - Course interested
- `{{steps.trigger.event.body.intakeYear}}` - Intake year
- `{{steps.trigger.event.body.consent}}` - Consent status
- `{{steps.trigger.event.body.university}}` - University name
- `{{steps.trigger.event.body.timestamp}}` - Submission timestamp

## Troubleshooting

### Form submission fails
- Check browser console for CORS errors
- Verify Pipedream webhook URL is correct
- Ensure the workflow is active (not paused)

### Data not received in Pipedream
- Check the workflow's event stream
- Verify the HTTP method is set to POST
- Check if the workflow is paused

### Actions not executing
- Check the step configuration
- Verify API connections (Google, Slack, etc.)
- Check the workflow execution logs

## Example Workflow Configuration

Here's a simple example workflow that sends an email notification:

1. **Trigger**: HTTP API (POST)
2. **Step 1**: Send Email
   - To: `your-email@example.com`
   - Subject: `New Lead: {{steps.trigger.event.body.fullName}}`
   - Body: 
     ```
     New lead form submission:
     
     Name: {{steps.trigger.event.body.fullName}}
     Email: {{steps.trigger.event.body.email}}
     Phone: {{steps.trigger.event.body.phone}}
     State: {{steps.trigger.event.body.state}}
     Course: {{steps.trigger.event.body.course}}
     Intake Year: {{steps.trigger.event.body.intakeYear}}
     University: {{steps.trigger.event.body.university}}
     ```

## Security Considerations

1. **Rate Limiting**: Pipedream has rate limits on free plans
2. **Data Privacy**: Ensure you comply with data protection regulations
3. **Validation**: Consider adding server-side validation in Pipedream
4. **Spam Protection**: You may want to add CAPTCHA or similar protection

## Free Tier Limits

Pipedream's free tier includes:
- 100 workflow invocations per day
- 100,000 events per month
- Basic integrations

For production use with high traffic, consider upgrading to a paid plan.

## Support

- Pipedream Documentation: [https://pipedream.com/docs](https://pipedream.com/docs)
- Pipedream Community: [https://pipedream.com/community](https://pipedream.com/community)


