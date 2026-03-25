document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    if (mobileMenuButton) {
        const nav = document.querySelector('nav');
        mobileMenuButton.addEventListener('click', function () {
            nav.classList.toggle('mobile-menu-open');
        });
    }

    // Form submission handling
    const findButton = document.getElementById('find-destinations');
    if (findButton) {
        findButton.addEventListener('click', function () {
            processForm();
        });
    }
});

// Process the form and generate recommendations
function processForm() {
    try {
        // Get form values - RENAMED: Changed 'mood' to 'fitness' for consistency
        const fitness = document.getElementById('fitness').value;
        const travelDate = document.getElementById('travel-date').value; // NEW: Get selected date
        const tripLengthRaw = document.getElementById('trip-length').value;
        const climate = document.getElementById('climate').value;
        const activityLevelRaw = document.getElementById('activity-level').value;
        const budget = document.getElementById('budget').value;

        // Get selected interests (optional)
        const interestCheckboxes = document.querySelectorAll('input[name="interests"]:checked');
        const interests = Array.from(interestCheckboxes).map(checkbox => checkbox.value);

        // VALIDATE: Ensure all required fields are filled (date is optional)
        if (!fitness || !tripLengthRaw || !climate || !activityLevelRaw || !budget) {
            alert('Please fill out all required fields.');
            console.warn('Form validation failed - missing fields');
            return;
        }

        // PROCESS: Convert date to season if provided, otherwise use default logic
        const season = travelDate ? getSeasonFromDate(travelDate) : null;

        // MAP: Convert form values to match destination data structure
        const tripLength = normalizeTripLength(tripLengthRaw);
        const activityLevel = normalizeActivityLevel(activityLevelRaw);

        // Log values for debugging
        console.log('Form submitted with values:', {
            fitness,
            travelDate,
            season: season || 'not specified',
            tripLength,
            climate,
            activityLevel,
            budget,
            interests
        });

        // Generate recommendations
        const recommendations = generateRecommendations(fitness, season, tripLength, climate, activityLevel, budget, interests);

        // NOTE: Season filtering is optional - only applied if user selected a date
        // If no date selected, season will be null and season filtering is skipped

        // HANDLE: Empty results - show fallback message
        if (recommendations.length === 0) {
            console.warn('No recommendations found, trying with relaxed filters...');
            // Try again with more relaxed filtering
            const fallbackRecommendations = generateRecommendationsFallback(fitness, season, tripLength, climate, activityLevel, budget, interests);
            displayRecommendations(fallbackRecommendations);
        } else {
            displayRecommendations(recommendations);
        }

        // Show recommendations section
        const recommendationsSection = document.getElementById('recommendations');
        if (recommendationsSection) {
            recommendationsSection.classList.remove('hidden');
            // Scroll to recommendations
            setTimeout(() => {
                recommendationsSection.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    } catch (error) {
        console.error('Error in processForm:', error);
        alert('An error occurred. Please try again.');
    }
}

// HELPER: Normalize trip length values from form to destination data format
function normalizeTripLength(tripLengthRaw) {
    const tripLengthMap = {
        'weekend': 'short',       // 1-3 days → short
        'short': 'short',         // 4-7 days → short
        'medium': 'medium',       // 1-2 weeks → medium
        'long': 'long'            // 2+ weeks → long
    };
    return tripLengthMap[tripLengthRaw] || tripLengthRaw;
}

// HELPER: Normalize activity level values from form to destination data format
function normalizeActivityLevel(activityLevelRaw) {
    const activityMap = {
        'relaxed': 'relaxed',
        'moderate': 'moderate',
        'active': 'active',
        'adventurous': 'adventurous'
    };
    return activityMap[activityLevelRaw] || activityLevelRaw;
}

// HELPER: Determine season from date (month-based) for Nepal trekking
// Spring: March-May (best weather, clear views)
// Summer: June-August (monsoon season, avoid)
// Fall: September-November (excellent weather, popular)
// Winter: December-February (cold, limited options)
function getSeasonFromDate(dateString) {
    if (!dateString) return null;

    const date = new Date(dateString);
    const month = date.getMonth() + 1; // getMonth() returns 0-11, so add 1

    // Nepal trekking seasons based on months
    if (month >= 3 && month <= 5) return 'spring';      // March-May
    if (month >= 6 && month <= 8) return 'summer';      // June-August (monsoon)
    if (month >= 9 && month <= 11) return 'fall';       // September-November
    if (month === 12 || month === 1 || month === 2) return 'winter'; // December-February

    return null; // Fallback
}

// Generate personalized recommendations based on user preferences
function generateRecommendations(fitness, season, tripLength, climate, activityLevel, budget, interests = []) {
    // Check if destinations data is available
    if (!destinations || destinations.length === 0) {
        console.error('Destinations data not loaded');
        return [];
    }

    // Calculate match score for each destination
    const scoredDestinations = destinations.map(destination => {
        let score = 0;
        let matchCount = 0;

        // Score based on fitness match (high priority)
        if (destination.fitness && destination.fitness.includes(fitness)) {
            score += 30;
            matchCount++;
        }

        // Score based on season match (only if date was provided and season determined)
        if (season && destination.season && destination.season.includes(season)) {
            score += 20;
            matchCount++;
        }

        // Score based on trip length match
        if (destination.tripLength && destination.tripLength.includes(tripLength)) {
            score += 15;
            matchCount++;
        }

        // Score based on climate match
        if (destination.climate && destination.climate.includes(climate)) {
            score += 15;
            matchCount++;
        }

        // Score based on activity level match (high priority)
        if (destination.activityLevel && destination.activityLevel.includes(activityLevel)) {
            score += 25;
            matchCount++;
        }

        // Score based on budget match (high priority)
        if (destination.budget && destination.budget.includes(budget)) {
            score += 25;
            matchCount++;
        }

        // Score based on interests match, if provided
        const interestMatches = (Array.isArray(interests) && interests.length > 0)
            ? interests.filter(interest =>
                destination.interests && destination.interests.includes(interest)
              ).length
            : 0;

        score += interestMatches * 5;

        return {
            ...destination,
            score: score,
            matchCount: matchCount
        };
    });

    // Filter out destinations with very low scores (not matching at all)
    const validDestinations = scoredDestinations.filter(d => d.score > 0);

    // Sort destinations by score (highest first)
    const sortedDestinations = validDestinations.sort((a, b) => b.score - a.score);

    // Return top 6 recommendations
    return sortedDestinations.slice(0, 6);
}

// FALLBACK: Generate recommendations with relaxed filtering if no matches found
function generateRecommendationsFallback(fitness, season, tripLength, climate, activityLevel, budget, interests = []) {
    if (!destinations || destinations.length === 0) {
        return [];
    }

    // More lenient scoring - focus on at least one match
    const scoredDestinations = destinations.map(destination => {
        let score = 0;

        // Softer matching - if ANY field matches, include the destination
        if (destination.fitness && destination.fitness.includes(fitness)) {
            score += 20;
        } else {
            score += 1; // Still give points for being considered
        }

        // Season matching (only if season was determined from date)
        if (season && destination.season && destination.season.includes(season)) {
            score += 10;
        }

        if (destination.tripLength && destination.tripLength.includes(tripLength)) {
            score += 8;
        }

        if (destination.climate && destination.climate.includes(climate)) {
            score += 8;
        }

        if (destination.activityLevel && destination.activityLevel.includes(activityLevel)) {
            score += 15;
        }

        if (destination.budget && destination.budget.includes(budget)) {
            score += 15;
        }

        return {
            ...destination,
            score: score
        };
    });

    // Sort by score and return top destinations
    const sortedDestinations = scoredDestinations
        .sort((a, b) => b.score - a.score)
        .slice(0, 6);

    console.log('Fallback recommendations:', sortedDestinations.map(d => ({ name: d.name, score: d.score })));
    return sortedDestinations;
}

// Display recommendations in the UI with improved error handling
function displayRecommendations(recommendations) {
    const container = document.getElementById('recommendation-container');

    if (!container) {
        console.error('Recommendation container not found');
        alert('Error displaying recommendations. Please refresh the page.');
        return;
    }

    // Clear previous recommendations
    container.innerHTML = '';

    // HANDLE: No recommendations available
    if (!recommendations || recommendations.length === 0) {
        console.warn('No recommendations to display');
        container.innerHTML = `
            <div class="col-span-3 text-center py-12">
                <h3 class="text-xl font-semibold text-gray-800 mb-2">No matching destinations found</h3>
                <p class="text-gray-600 mb-4">No treks matched your exact preferences.</p>
                <p class="text-gray-500 text-sm">Try adjusting your preferences, especially budget or fitness level.</p>
            </div>
        `;
        return;
    }

    // Add recommendation cards
    recommendations.forEach((recommendation, index) => {
        try {
            const card = document.createElement('div');
            card.className = 'bg-white rounded-lg shadow-md overflow-hidden recommendation-card';

            // Safely handle interests array
            const interestsHTML = (recommendation.interests && Array.isArray(recommendation.interests))
                ? recommendation.interests.map(interest => `
                    <span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        ${escapeHtml(interest.charAt(0).toUpperCase() + interest.slice(1))}
                    </span>
                `).join('')
                : '';

            card.innerHTML = `
                <div class="h-48 overflow-hidden">
                    <img src="${escapeHtml(recommendation.image)}" alt="${escapeHtml(recommendation.name)}" class="w-full h-full object-cover" onerror="this.src='https://via.placeholder.com/400x300?text=${escapeHtml(recommendation.name)}'">
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-2">${escapeHtml(recommendation.name)}</h3>
                    <p class="text-gray-600 mb-4">${escapeHtml(recommendation.description)}</p>
                    ${interestsHTML ? `<div class="flex flex-wrap gap-2 mb-4">${interestsHTML}</div>` : ''}
                    <div class="mt-4">
                        <a href="details.html?id=${recommendation.id}" class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300">
                            View Details
                        </a>
                    </div>
                </div>
            `;

            container.appendChild(card);
        } catch (error) {
            console.error(`Error rendering recommendation ${index}:`, error);
        }
    });

    // Add success message
    console.log(`Successfully displayed ${recommendations.length} recommendations`);
}

// HELPER: Escape HTML to prevent XSS
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}