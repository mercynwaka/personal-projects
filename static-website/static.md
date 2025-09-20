# Implementation Steps
## Step 1 — Prepare Website Content 
● Create a simple static site using HTML, CSS, and (optional) 
JavaScript. 
● Keep everything in one folder (e.g. website/). 
● Version control it with Git and push to your GitHub repo. 

Step 2 — Create S3 Bucket 
● Create an S3 bucket (unique name) 
● Enable static website hosting. 
● Set index document to index.html and error document to 
error.html.(the above naming convention is optional ) 
● Block all public access OFF (or configure bucket policy for public 
read). (mayowa spoke about this in class, read more on security 
group if this part iis convusing)

Step 3 — Upload Website Files 
● Use Ansible playbook to: 
○ Create the S3 bucket if not existing 
○ Sync your local website files to the bucket 
● This is where you apply your automation skill. 

Step 4 — Set Up CloudFront 
● Create a CloudFront distribution pointing to your S3 bucket. 
● Configure cache settings and default root object. 

Step 5 — Set Up Origin Access Control (OAC) 
● Restrict S3 bucket access to only CloudFront using OAC. 
● This blocks direct public access to S3. 

Step 6 — Register a Domain 
● Buy/register a domain in Amazon Route 53 or another DNS provider. 

Step 7 — Provision SSL Certificate 
● Request and validate an SSL certificate through AWS Certificate 
Manager (for HTTPS). 


Step 8 — Configure WAF Protection 
● Use AWS WAF to protect your site from common web attacks (SQLi, 
XSS, etc.) 

Step 9 — Set Up DNS Records 
● In Route 53, create an alias record pointing your domain to the 
CloudFront distribution.