# TFGBV and Online Gender Harms Analyser

A comprehensive semantic analysis tool for identifying technology-facilitated gender-based violence (TFGBV), misogyny, hate speech, and dangerous speech in text and images. Built with React and powered by Claude AI.

## Overview

This tool applies international research frameworks to analyse content for gendered harms, providing detailed qualitative analysis and quantitative statistical summaries with visualisations. It supports multiple input formats, large document processing, and multi-language content.

## Features

### Content analysis
- Detection of misogyny, sexism, and gendered hate speech
- Identification of TFGBV patterns (harassment, threats, doxing, image-based abuse, stalking, coordinated campaigns)
- Recognition of dangerous speech and escalation indicators
- Analysis of gendered enemy image construction and weaponised misogyny
- Intersectional targeting detection (race, ethnicity, LGBTQI+ status)

### Input formats
- Plain text (.txt)
- PDF documents (native processing)
- Word documents (.docx)
- Rich text format (.rtf)
- Images (PNG, JPG, GIF, WebP) for screenshot and meme analysis
- Drag-and-drop support
- Direct text paste

### Advanced capabilities
- **Document chunking**: Automatically splits large documents (100k+ characters) into overlapping segments for comprehensive analysis
- **Prompt caching**: Caches the research framework to reduce costs and increase capacity
- **Deep analysis mode**: Extended thinking for nuanced analysis of subtle or complex content
- **Multi-language support**: Analyses content in any language with cross-language campaign detection
- **Statistical summaries**: Visual charts showing severity levels, harm distribution, and TFGBV patterns

### Visualisations
- Overall severity indicator with colour-coded scale
- Harm severity by category (bar chart)
- Distribution of harmful content (pie chart)
- TFGBV pattern analysis (radar chart)
- Targeting patterns grid
- Escalation risk and coordination indicators

## Research framework

The analysis draws on research from:

- New Zealand Classification Office
- Race Relations Commissioner (NZ)
- The Disinformation Project (NZ)
- Netsafe and InternetNZ
- Te Pūnaha Matatini
- Victoria University of Wellington
- University of Auckland
- Columbia University Institute of Global Politics
- UN Women and WHO
- Australian eSafety Commissioner
- UNESCO, Amnesty International, Inter-Parliamentary Union

## Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/gendered-harm-analyser.git
cd gendered-harm-analyser

# Install dependencies
npm install

# Start development server
npm run dev
```

## Configuration

The application requires access to the Anthropic API. When deployed as a Claude Artifact, API access is handled automatically. For standalone deployment, you will need to configure API authentication in the `callAPI` function.

## Usage

1. Upload content via drag-and-drop or file selection, or paste text directly
2. Optionally enable **Deep Analysis Mode** for complex content
3. Configure language settings if analysing non-English content
4. Enable or disable statistical summary generation
5. Click **Analyse Content**
6. Review the detailed analysis report and statistical visualisations

## Technical specifications

- **Maximum file size**: 5MB for documents
- **Maximum images**: 10 per analysis
- **Chunk size**: 30,000 characters with 2,000 character overlap
- **Supported image formats**: JPEG, PNG, GIF, WebP
- **API model**: Claude Sonnet 4

## Project structure

```
gendered-harm-analyser/
├── gendered-harm-analyser.jsx   # Main React component
├── package.json                  # Dependencies and scripts
├── README.md                     # Documentation
├── .gitignore                    # Git ignore rules
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
└── index.html                   # Entry HTML file
```

## Dependencies

- **React 18**: UI framework
- **Recharts**: Statistical visualisations
- **Mammoth**: DOCX text extraction
- **Lucide React**: Icons
- **Tailwind CSS**: Styling

## Limitations

- Analysis quality depends on the clarity and completeness of input content
- Very large documents may require multiple analysis passes
- Image analysis works best with clear, readable screenshots
- Statistical extraction relies on structured API responses

## Contributing

Contributions are welcome. Please ensure any changes maintain the accuracy of the research framework and do not compromise the tool's ability to detect harmful content.

## License

MIT License

## Acknowledgements

This tool was developed to support researchers, journalists, policy makers, and advocates working to understand and address technology-facilitated gender-based violence. The research framework synthesises work from numerous scholars and institutions dedicated to making online spaces safer for women and marginalised communities.
