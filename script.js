document.addEventListener('DOMContentLoaded', () => {
    // Sliders
    const sliders = [
        { id: 'chestSlider', valId: 'chestValue' },
        { id: 'lengthSlider', valId: 'lengthValue' },
        { id: 'weightSlider', valId: 'weightValue' }
    ];

    sliders.forEach(s => {
        const slider = document.getElementById(s.id);
        const valDisp = document.getElementById(s.valId);
        slider.addEventListener('input', (e) => {
            valDisp.textContent = `${e.target.value}%`;
        });
    });

    // Style Selector
    const styleBtns = document.querySelectorAll('.style-btn');
    styleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            styleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Pattern Selector
    const patternItems = document.querySelectorAll('.pattern-item');
    patternItems.forEach(item => {
        item.addEventListener('click', () => {
            patternItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Image Upload & Default
    const imageUpload = document.getElementById('imageUpload');
    const previewImage = document.getElementById('previewImage');
    const useDefaultBtn = document.getElementById('useDefaultBtn');
    const breedSelect = document.getElementById('breedSelect');
    const angleSelect = document.getElementById('angleSelect');
    
    function getDefaultImage() {
        const breed = breedSelect.value;
        const angle = angleSelect.value;
        
        // 針對比熊犬使用本地端照片
        if (breed === 'bichon') {
            if (angle === 'front') return '比熊正面.jpg';
            if (angle === 'side' || angle === 'side45') return '比熊側面.jpg';
        }
        
        // 其他品種使用預設照片
        const breedImages = {
            'poodle': 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800',
            'shiba': 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800',
            'corgi': 'https://images.unsplash.com/photo-1597626133663-cb34ae923fc8?auto=format&fit=crop&q=80&w=800',
            'bichon': 'https://images.unsplash.com/photo-1629007624641-76472485fce3?auto=format&fit=crop&q=80&w=800',
            'frenchie': 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
            'golden': 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&fit=crop&q=80&w=800'
        };
        
        return breedImages[breed] || breedImages['poodle'];
    }

    // Default dog image for testing
    let defaultDogUrl = getDefaultImage();
    previewImage.src = defaultDogUrl; // Initialize with correct breed and angle

    function updatePreview() {
        defaultDogUrl = getDefaultImage();
        previewImage.src = defaultDogUrl;
        imageUpload.value = ''; // Reset file input
    }

    breedSelect.addEventListener('change', updatePreview);
    angleSelect.addEventListener('change', updatePreview);

    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                previewImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    useDefaultBtn.addEventListener('click', () => {
        previewImage.src = defaultDogUrl;
        imageUpload.value = ''; // Reset file input
    });

    // Generate Action (Mock API Call)
    const generateBtn = document.getElementById('generateBtn');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const apiKeyInput = document.getElementById('apiKey');
    
    generateBtn.addEventListener('click', async () => {
        const apiKey = apiKeyInput.value.trim();
        
        // Configuration for API
        const config = {
            breed: document.getElementById('breedSelect').value,
            angle: document.getElementById('angleSelect').value,
            chest: document.getElementById('chestSlider').value,
            length: document.getElementById('lengthSlider').value,
            weight: document.getElementById('weightSlider').value,
            style: document.querySelector('.style-btn.active').dataset.style,
            pattern: document.querySelector('.pattern-item.active').dataset.pattern
        };

        console.log('Generating Try-on with config:', config);

        if (!apiKey) {
            alert('Please enter your OpenAI API Key for local testing.\n(It is only used locally, not saved anywhere)');
            // For demo purposes, we proceed anyway to show the loading effect
        }

        // Show loading state
        loadingOverlay.classList.add('active');
        generateBtn.disabled = true;
        
        try {
            /* 
             * ==========================================
             * TODO: AI Inpainting API Integration Here
             * ==========================================
             * 1. Auto Masking: 
             *    Use an API (like segment-anything) or a pre-defined heuristical logic to create a mask of the dog's body based on 'angle' and 'breed'.
             * 2. Prepare Prompt:
             *    prompt = `A photorealistic ${config.breed} dog wearing a ${config.pattern} ${config.style}, matching the body shape and lighting...`
             * 3. Call Inpainting API (e.g. OpenAI DALL-E Inpainting / Stable Diffusion):
             *    const response = await fetch('https://api.openai.com/v1/images/edits', {
             *      method: 'POST',
             *      headers: { 'Authorization': `Bearer ${apiKey}` },
             *      body: formData // contains image, mask, and prompt
             *    });
             *    const data = await response.json();
             * 4. Update previewImage.src with data.data[0].url
             */

            // Simulate API latency (3 seconds)
            await new Promise(resolve => setTimeout(resolve, 3000));
            
            // Mock Success Result (Replace with a dog in clothes image)
            // Here we use a placeholder image of a dog wearing something to simulate result
            previewImage.src = 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800'; 
            
        } catch (error) {
            console.error('API Error:', error);
            alert('An error occurred during image generation.');
        } finally {
            loadingOverlay.classList.remove('active');
            generateBtn.disabled = false;
        }
    });
});
