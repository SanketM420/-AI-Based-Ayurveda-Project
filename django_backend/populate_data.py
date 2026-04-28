import os
import django

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ayurveda.settings')
django.setup()

from yoga.models import YogaPractice
from diet.models import MealPlan
from django.contrib.auth.models import User

def populate_yoga_practices():
    """Populate the database with sample yoga practices"""
    practices = [
        # Vata-balancing practices
        {
            'name': 'Morning Vata-Balancing Yoga',
            'description': 'Gentle, grounding poses to balance Vata energy',
            'duration': 20,
            'dosha_type': 'vata',
            'practice_type': 'Asana Practice',
            'benefits': 'Increases stability, reduces anxiety, grounds nervous system',
            'difficulty': 'beginner'
        },
        {
            'name': 'Nadi Shodhana Pranayama',
            'description': 'Alternate nostril breathing for balance',
            'duration': 10,
            'dosha_type': 'vata',
            'practice_type': 'Breathing Practice',
            'benefits': 'Balances nervous system, calms mind, improves focus',
            'difficulty': 'beginner'
        },
        {
            'name': 'Mindfulness Meditation',
            'description': 'Guided mindfulness practice for mental clarity',
            'duration': 15,
            'dosha_type': 'vata',
            'practice_type': 'Meditation',
            'benefits': 'Reduces stress, improves concentration, emotional balance',
            'difficulty': 'beginner'
        },
        {
            'name': 'Evening Pitta-Cooling Yoga',
            'description': 'Cooling poses to balance Pitta energy',
            'duration': 25,
            'dosha_type': 'vata',
            'practice_type': 'Asana Practice',
            'benefits': 'Cools body temperature, releases tension, prepares for rest',
            'difficulty': 'intermediate'
        },
        
        # Pitta-balancing practices
        {
            'name': 'Cooling Moon Salutations',
            'description': 'Gentle flowing sequences to cool the body',
            'duration': 20,
            'dosha_type': 'pitta',
            'practice_type': 'Asana Practice',
            'benefits': 'Reduces heat, calms the mind, promotes relaxation',
            'difficulty': 'beginner'
        },
        {
            'name': 'Sheetali Pranayama',
            'description': 'Cooling breath technique for Pitta',
            'duration': 10,
            'dosha_type': 'pitta',
            'practice_type': 'Breathing Practice',
            'benefits': 'Cools the body, reduces stress, calms the nervous system',
            'difficulty': 'intermediate'
        },
        {
            'name': 'Loving-Kindness Meditation',
            'description': 'Cultivating compassion and emotional balance',
            'duration': 15,
            'dosha_type': 'pitta',
            'practice_type': 'Meditation',
            'benefits': 'Reduces anger, promotes emotional balance, increases empathy',
            'difficulty': 'beginner'
        },
        
        # Kapha-balancing practices
        {
            'name': 'Energizing Sun Salutations',
            'description': 'Dynamic sequences to stimulate energy',
            'duration': 25,
            'dosha_type': 'kapha',
            'practice_type': 'Asana Practice',
            'benefits': 'Boosts energy, improves circulation, reduces lethargy',
            'difficulty': 'intermediate'
        },
        {
            'name': 'Bhastrika Pranayama',
            'description': 'Energizing breath of fire',
            'duration': 10,
            'dosha_type': 'kapha',
            'practice_type': 'Breathing Practice',
            'benefits': 'Increases energy, clears sinuses, improves focus',
            'difficulty': 'advanced'
        },
        {
            'name': 'Walking Meditation',
            'description': 'Mindful movement practice',
            'duration': 20,
            'dosha_type': 'kapha',
            'practice_type': 'Meditation',
            'benefits': 'Promotes mindfulness, increases awareness, gentle exercise',
            'difficulty': 'beginner'
        },
        
        # Balanced practices
        {
            'name': 'Balanced Hatha Yoga',
            'description': 'Gentle practice for all constitutions',
            'duration': 30,
            'dosha_type': 'balanced',
            'practice_type': 'Asana Practice',
            'benefits': 'Promotes overall balance, flexibility, and strength',
            'difficulty': 'beginner'
        },
        {
            'name': 'Ujjayi Breathing',
            'description': 'Victorious breath for focus and calm',
            'duration': 10,
            'dosha_type': 'balanced',
            'practice_type': 'Breathing Practice',
            'benefits': 'Improves focus, calms the mind, enhances practice',
            'difficulty': 'beginner'
        }
    ]
    
    for practice_data in practices:
        practice, created = YogaPractice.objects.get_or_create(
            name=practice_data['name'],
            defaults=practice_data
        )
        if created:
            print(f"Created yoga practice: {practice.name}")
        else:
            print(f"Yoga practice already exists: {practice.name}")

def populate_meal_plans():
    """Populate the database with sample meal plans"""
    meals = [
        # Vata-balancing meals
        {
            'name': 'Warm Oatmeal Bowl with Almonds',
            'description': 'Steel-cut oats with warming spices, almonds, and warm milk',
            'dosha_type': 'vata',
            'meal_type': 'breakfast',
            'ingredients': 'Steel-cut oats, Cinnamon, Almonds, Warm milk, Honey',
            'preparation': 'Cook oats with milk and cinnamon. Top with chopped almonds and honey.',
            'benefits': 'Grounding and nourishing for Vata constitution',
            'calories': 320
        },
        {
            'name': 'Nourishing Lentil Soup with Rice',
            'description': 'Split lentils with digestive spices and basmati rice',
            'dosha_type': 'vata',
            'meal_type': 'lunch',
            'ingredients': 'Split red lentils, Basmati rice, Turmeric, Cumin, Ghee',
            'preparation': 'Cook lentils with turmeric and cumin. Serve with basmati rice and a drizzle of ghee.',
            'benefits': 'Stabilizing and easy to digest for Vata',
            'calories': 450
        },
        {
            'name': 'Creamy Kitchari with Ghee',
            'description': 'Split mung beans with turmeric, cumin, and ghee',
            'dosha_type': 'vata',
            'meal_type': 'dinner',
            'ingredients': 'Split mung beans, Turmeric, Cumin, Ginger, Ghee',
            'preparation': 'Cook mung beans with digestive spices. Add ghee before serving.',
            'benefits': 'Easy to digest and deeply nourishing',
            'calories': 280
        },
        {
            'name': 'Herbal Tea with Dates',
            'description': 'Chamomile tea with 2-3 Medjool dates and cardamom',
            'dosha_type': 'vata',
            'meal_type': 'snack',
            'ingredients': 'Chamomile tea, Medjool dates, Cardamom',
            'preparation': 'Brew chamomile tea with cardamom. Serve with pitted dates.',
            'benefits': 'Calming and energizing afternoon boost',
            'calories': 120
        },
        
        # Pitta-balancing meals
        {
            'name': 'Cooling Berry Smoothie Bowl',
            'description': 'Blended fruits with cooling yogurt and mint',
            'dosha_type': 'pitta',
            'meal_type': 'breakfast',
            'ingredients': 'Mixed berries, Coconut yogurt, Mint leaves, Honey, Chia seeds',
            'preparation': 'Blend frozen berries with coconut yogurt. Top with mint, honey, and chia seeds.',
            'benefits': 'Cooling and satisfying for Pitta constitution',
            'calories': 280
        },
        {
            'name': 'Refreshing Quinoa Salad',
            'description': 'Quinoa with cucumber, herbs, and lemon dressing',
            'dosha_type': 'pitta',
            'meal_type': 'lunch',
            'ingredients': 'Quinoa, Cucumber, Fresh herbs, Lemon juice, Olive oil',
            'preparation': 'Cook quinoa and let cool. Mix with chopped cucumber, herbs, lemon juice, and olive oil.',
            'benefits': 'Refreshing and anti-inflammatory for Pitta',
            'calories': 420
        },
        {
            'name': 'Light Vegetable Broth',
            'description': 'Clear vegetable broth with cooling herbs',
            'dosha_type': 'pitta',
            'meal_type': 'dinner',
            'ingredients': 'Vegetable broth, Mint, Cilantro, Cucumber, Coconut water',
            'preparation': 'Heat vegetable broth with fresh herbs. Serve with cucumber slices.',
            'benefits': 'Soothing and cooling for Pitta',
            'calories': 180
        },
        {
            'name': 'Cucumber Mint Cooler',
            'description': 'Fresh cucumber slices with mint and lime water',
            'dosha_type': 'pitta',
            'meal_type': 'snack',
            'ingredients': 'Cucumber, Mint leaves, Lime juice, Water',
            'preparation': 'Slice cucumber and serve with mint leaves in lime water.',
            'benefits': 'Cooling and hydrating for Pitta',
            'calories': 50
        },
        
        # Kapha-balancing meals
        {
            'name': 'Light Vegetable Omelette',
            'description': 'Egg whites with light vegetables and warming herbs',
            'dosha_type': 'kapha',
            'meal_type': 'breakfast',
            'ingredients': 'Egg whites, Spinach, Bell peppers, Turmeric, Ginger',
            'preparation': 'Whisk egg whites with turmeric and ginger. Cook with vegetables.',
            'benefits': 'Light and warming for Kapha constitution',
            'calories': 220
        },
        {
            'name': 'Steamed Vegetables with Millet',
            'description': 'Steamed seasonal vegetables with light grains',
            'dosha_type': 'kapha',
            'meal_type': 'lunch',
            'ingredients': 'Seasonal vegetables, Millet, Ginger, Coriander, Lemon',
            'preparation': 'Steam vegetables with ginger. Cook millet and serve with lemon and coriander.',
            'benefits': 'Light and stimulating for Kapha digestion',
            'calories': 380
        },
        {
            'name': 'Clear Soup with Herbs',
            'description': 'Light soup with ginger and digestive spices',
            'dosha_type': 'kapha',
            'meal_type': 'dinner',
            'ingredients': 'Clear vegetable soup, Ginger, Black pepper, Fresh herbs',
            'preparation': 'Prepare clear vegetable soup with ginger and black pepper. Garnish with fresh herbs.',
            'benefits': 'Light and detoxifying for Kapha',
            'calories': 150
        },
        {
            'name': 'Spiced Green Tea with Nuts',
            'description': 'Green tea with warming spices and a handful of nuts',
            'dosha_type': 'kapha',
            'meal_type': 'snack',
            'ingredients': 'Green tea, Walnuts, Cinnamon, Ginger',
            'preparation': 'Brew green tea with cinnamon and ginger. Serve with a small handful of walnuts.',
            'benefits': 'Warming and stimulating for Kapha energy',
            'calories': 100
        },
        
        # Balanced meals
        {
            'name': 'Balanced Breakfast Bowl',
            'description': 'Whole grain bowl with fruits and healthy fats',
            'dosha_type': 'balanced',
            'meal_type': 'breakfast',
            'ingredients': 'Quinoa, Blueberries, Almonds, Chia seeds, Coconut flakes',
            'preparation': 'Cook quinoa and mix with blueberries, chopped almonds, chia seeds, and coconut flakes.',
            'benefits': 'Nutritious and balanced for all constitutions',
            'calories': 300
        },
        {
            'name': 'Harvest Grain Bowl',
            'description': 'Mixed grains with roasted vegetables',
            'dosha_type': 'balanced',
            'meal_type': 'lunch',
            'ingredients': 'Brown rice, Quinoa, Roasted vegetables, Tahini, Lemon',
            'preparation': 'Cook grains and roast vegetables. Mix together with tahini and lemon dressing.',
            'benefits': 'Complete nutrition for balanced energy',
            'calories': 450
        }
    ]
    
    for meal_data in meals:
        meal, created = MealPlan.objects.get_or_create(
            name=meal_data['name'],
            defaults=meal_data
        )
        if created:
            print(f"Created meal plan: {meal.name}")
        else:
            print(f"Meal plan already exists: {meal.name}")

if __name__ == '__main__':
    print("Populating yoga practices...")
    populate_yoga_practices()
    
    print("\nPopulating meal plans...")
    populate_meal_plans()
    
    print("\nData population complete!")