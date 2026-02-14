$themeStyles = @'

      /* ===== COMPREHENSIVE THEME SUPPORT ===== */
      body {
        min-height: 100vh;
        background: white;
        transition: background-color 0.3s ease;
      }

      /* Dark Theme Overrides */
      body.theme-dark {
        background: #0f172a;
        color: #e2e8f0;
      }

      body.theme-dark .content-page {
        color: #e2e8f0;
      }

      body.theme-dark .content-page h1,
      body.theme-dark .content-page h2,
      body.theme-dark .content-page h3,
      body.theme-dark .blog-title,
      body.theme-dark .job-title,
      body.theme-dark .tutorial-title {
        color: #f1f5f9;
      }

      body.theme-dark .content-page p,
      body.theme-dark .content-page li,
      body.theme-dark .blog-excerpt,
      body.theme-dark .job-description,
      body.theme-dark .faq-answer,
      body.theme-dark .tutorial-description,
      body.theme-dark .support-card p,
      body.theme-dark .benefit-card p {
        color: #cbd5e1;
      }

      body.theme-dark .back-link,
      body.theme-dark .contact-card a,
      body.theme-dark .doc-card h3,
      body.theme-dark .support-card h3,
      body.theme-dark .benefit-card h3 {
        color: #818cf8;
      }

      body.theme-dark .back-link:hover {
        color: #a5b4fc;
      }

      body.theme-dark .doc-card,
      body.theme-dark .faq-item,
      body.theme-dark .blog-card,
      body.theme-dark .job-listing,
      body.theme-dark .contact-form,
      body.theme-dark .contact-card,
      body.theme-dark .tutorial-card,
      body.theme-dark .support-card,
      body.theme-dark .benefit-card {
        background: #1e293b;
        border-color: #334155;
      }

      body.theme-dark .faq-question:hover,
      body.theme-dark .faq-question.active {
        background: #334155;
      }

      body.theme-dark .faq-question h3,
      body.theme-dark .form-group label {
        color: #f1f5f9;
      }

      body.theme-dark .search-box input,
      body.theme-dark .form-group input,
      body.theme-dark .form-group textarea,
      body.theme-dark .form-group select {
        background: #0f172a;
        border-color: #475569;
        color: #e2e8f0;
      }
      
      body.theme-dark .job-tag,
      body.theme-dark .blog-category,
      body.theme-dark .tutorial-level {
        background: #334155;
        color: #cbd5e1;
      }
      
      body.theme-dark .hero-section,
      body.theme-dark .status-banner,
      body.theme-dark .tutorial-header {
        background: linear-gradient(135deg, #1e293b, #0f172a);
        color: #f1f5f9;
      }

      body.theme-dark .blog-author,
      body.theme-dark .tutorial-topics li {
        border-top-color: #334155;
        border-bottom-color: #334155;
      }

      /* Blue Theme Overrides */
      body.theme-blue {
        background: #0c4a6e;
        color: #e0f2fe;
      }

      body.theme-blue .content-page {
        color: #e0f2fe;
      }

      body.theme-blue .content-page h1,
      body.theme-blue .content-page h2,
      body.theme-blue .content-page h3,
      body.theme-blue .blog-title,
      body.theme-blue .job-title,
      body.theme-blue .tutorial-title {
        color: #f0f9ff;
      }

      body.theme-blue .content-page p,
      body.theme-blue .content-page li,
      body.theme-blue .blog-excerpt,
      body.theme-blue .job-description,
      body.theme-blue .faq-answer,
      body.theme-blue .tutorial-description,
      body.theme-blue .support-card p,
      body.theme-blue .benefit-card p {
        color: #bae6fd;
      }

      body.theme-blue .back-link,
      body.theme-blue .contact-card a,
      body.theme-blue .doc-card h3,
      body.theme-blue .support-card h3,
      body.theme-blue .benefit-card h3 {
        color: #7dd3fc;
      }

      body.theme-blue .back-link:hover {
        color: #a5f3fc;
      }

      body.theme-blue .doc-card,
      body.theme-blue .faq-item,
      body.theme-blue .blog-card,
      body.theme-blue .job-listing,
      body.theme-blue .contact-form,
      body.theme-blue .contact-card,
      body.theme-blue .tutorial-card,
      body.theme-blue .support-card,
      body.theme-blue .benefit-card {
        background: #075985;
        border-color: #0369a1;
      }

      body.theme-blue .faq-question:hover,
      body.theme-blue .faq-question.active {
        background: #0369a1;
      }

      body.theme-blue .faq-question h3,
      body.theme-blue .form-group label {
        color: #f0f9ff;
      }

      body.theme-blue .search-box input,
      body.theme-blue .form-group input,
      body.theme-blue .form-group textarea,
      body.theme-blue .form-group select {
        background: #0c4a6e;
        border-color: #0369a1;
        color: #e0f2fe;
      }

      body.theme-blue .job-tag,
      body.theme-blue .blog-category,
      body.theme-blue .tutorial-level {
        background: #0369a1;
        color: #bae6fd;
      }

      body.theme-blue .hero-section,
      body.theme-blue .status-banner,
      body.theme-blue .tutorial-header {
        background: linear-gradient(135deg, #075985, #0c4a6e);
        color: #f0f9ff;
      }

      body.theme-blue .blog-author,
      body.theme-blue .tutorial-topics li {
        border-top-color: #0369a1;
        border-bottom-color: #0369a1;
      }
'@

$files = @('about.html', 'privacy.html', 'terms.html', 'cookies.html', 'contact.html', 'documentation.html', 'tutorials.html', 'support.html', 'faq.html', 'blog.html', 'careers.html')

foreach ($file in $files) {
    $path = "c:/Users/ASUS/OneDrive/Desktop/SYNNOVIQ INTERN/Intern Project 2 New/$file"
    if (Test-Path $path) {
        $content = Get-Content $path -Raw
        
        # Remove old theme styles if they exist
        $content = $content -replace '(?s)\s*/\* ===== COMPREHENSIVE THEME SUPPORT ===== \*/.*?(?=\r?\n    </style>)', ''
        $content = $content -replace '(?s)\s*/\* Theme-specific overrides for visibility \*/.*?(?=\r?\n    </style>)', ''
        $content = $content -replace '(?s)\s*/\* Dark theme form and card styles \*/.*?(?=\r?\n    </style>)', ''
        $content = $content -replace '(?s)\s*/\* Blue theme form and card styles \*/.*?(?=\r?\n    </style>)', ''
        
        # Add new theme styles before closing style tag
        $content = $content -replace '(    </style>)', "$themeStyles`r`n`$1"
        
        Set-Content $path $content -NoNewline
        Write-Host "Updated: $file"
    }
}

Write-Host "All files updated with even MORE comprehensive theme support!"
