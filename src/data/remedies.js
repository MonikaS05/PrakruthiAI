// --- 1. IMPORT YOUR IMAGES ---
// Note: Replace these filenames with your actual downloaded filenames
import balasanaImg from '../assets/yoga/balasana.jpg';
import uttanasanaImg from '../assets/yoga/uttanasana.jpg';
import bhujangasanaImg from '../assets/yoga/bhujangasana.jpg';
import shavasanaImg from '../assets/yoga/shavasana.jpg';
import sitaliImg from '../assets/yoga/sitali.jpg';
import viparitaImg from '../assets/yoga/viparita.jpg';
import vajrasanaImg from '../assets/yoga/vajrasana.jpg';
import pawanImg from '../assets/yoga/pawanmuktasana.jpg';
import suptaImg from '../assets/yoga/suptabaddha.jpg';
import matsyasanaImg from '../assets/yoga/matsyasana.jpg';
import ustrasanaImg from '../assets/yoga/ustrasana.jpg';
import simhasanaImg from '../assets/yoga/simhasana.jpg';
import malasanaImg from '../assets/yoga/malasana.jpg';
import ardhaImg from '../assets/yoga/ardha.jpg';
import vrksasanaImg from '../assets/yoga/vrksasana.jpg';
import suryaImg from '../assets/yoga/surya.jpg';
import anandaImg from '../assets/yoga/anandabalasana.jpg';
import paschimoImg from '../assets/yoga/paschimottanasana.jpg';
import suptaTwistImg from '../assets/yoga/suptamatsyendrasana.jpg';
import anulomImg from '../assets/yoga/anulom.jpg';
import trikonImg from '../assets/yoga/trikonasana.jpg';
import kapotaImg from '../assets/yoga/kapotasana.jpg';
import catcowImg from '../assets/yoga/catcow.jpg';

export const symptomsData = {
  "Headache": {
    subTypes: {
      "Migraine": { 
        desc: "Throbbing pain with sensitivity to light and sound", 
        remedies: [
          "**Thermal Contrast Therapy:** Apply a cold, damp compress to the back of your neck and forehead for 15 minutes.",
          "**Zingiber-Infused Hydration:** Sip freshly brewed ginger tea slowly.",
          "**Sensory Deprivation:** Retreat to a completely dark, silent room."
        ], 
        yoga: { name: "Balasana (Child's Pose)", image: balasanaImg }
      },
      "Tension": { 
        desc: "Band-like pressure around the forehead and temples", 
        remedies: [
          "**Peppermint Essential Stimulation:** Gently massage peppermint oil into your temples.",
          "**Cervical Release Exercises:** Perform slow neck rotations.",
          "**Vagus Nerve Calming:** Practice rhythmic deep breathing."
        ], 
        yoga: { name: "Uttanasana (Standing Forward Fold)", image: uttanasanaImg }
      },
      "Sinus": { 
        desc: "Pressure behind eyes and nose with nasal congestion", 
        remedies: [
          "**Steam Inhalation Therapy:** Inhale steam infused with eucalyptus oil.",
          "**Warm Nasal Compress:** Apply a warm towel across the bridge of the nose.",
          "**Herbal Decongestant Tea:** Drink warm tea spiced with black pepper and cloves."
        ], 
        yoga: { name: "Bhujangasana (Cobra Pose)", image: bhujangasanaImg }
      }
    }
  },

  "Fever / Body Heat": {
    subTypes: {
      "Viral Fever": { 
        desc: "High temperature accompanied by body aches and chills", 
        remedies: [
          "**Tulsi-Ginger Decoction:** Boil Holy Basil and ginger until reduced.",
          "**Lukewarm Hydrotherapy:** Gently sponge the body with lukewarm water.",
          "**Congee Nutrition:** Consume light Moong Dal khichdi."
        ], 
        yoga: { name: "Shavasana (Corpse Pose)", image: shavasanaImg }
      },
      "Heat Exhaustion": { 
        desc: "Overheating due to sun exposure or dehydration", 
        remedies: [
          "**Electrolyte Replenishment:** Drink fresh coconut water immediately.",
          "**Sandalwood Cooling Paste:** Apply sandalwood paste to the forehead.",
          "**Pitta-Pacifying Buttermilk:** Sip buttermilk with cumin."
        ], 
        yoga: { name: "Sitali Pranayama (Cooling Breath)", image: sitaliImg }
      },
      "Internal Heat": { 
        desc: "Burning sensations, acidity, or inflammatory skin rashes", 
        remedies: [
          "**Aloe Vera Inner-Gel Juice:** Drink 30ml of pure Aloe juice.",
          "**Magnesium Foot Soak:** Immerse feet in a cool basin with Epsom salt.",
          "**Cucurbitaceous Hydration:** Eat watermelon or cucumber."
        ], 
        yoga: { name: "Viparita Karani (Legs-up-the-Wall)", image: viparitaImg }
      }
    }
  },

  "Digestive Distress": {
    subTypes: {
      "Acidity & Heartburn": { 
        desc: "Burning sensation in the chest", 
        remedies: [
          "**Alkaline Dairy Buffer:** Drink chilled milk with rose water.",
          "**Fennel Digestive Spark:** Chew roasted fennel seeds after meals.",
          "**Hydrating pH Balance:** Sip coconut water to balance internal pH."
        ], 
        yoga: { name: "Vajrasana (Thunderbolt Pose)", image: vajrasanaImg }
      },
      "Bloating & Gas": { 
        desc: "Tight, full feeling in the stomach with trapped air", 
        remedies: [
          "**Hing (Asafoetida) Solution:** Dissolve Hing in warm water.",
          "**Ginger-Lemon Agni Tea:** Drink ginger tea with lemon.",
          "**Carminative Mastication:** Chew ginger with rock salt."
        ], 
        yoga: { name: "Pawanmuktasana (Wind-Relieving Pose)", image: pawanImg }
      },
      "Diarrhea": { 
        desc: "Frequent, loose, or watery stools", 
        remedies: [
          "**Pomegranate Astringent Therapy:** Drink pomegranate juice.",
          "**Probiotic Banana Mash:** Eat bananas mixed with curd.",
          "**Rice-Water Rehydration:** Drink starchy water from boiled rice."
        ], 
        yoga: { name: "Supta Baddha Konasana (Reclined Bound Angle)", image: suptaImg }
      }
    }
  },

  "Cold / Cough": {
    subTypes: {
      "Dry Cough": { 
        desc: "Tickle in the throat without mucus production", 
        remedies: [
          "**Honey-Piperine Shield:** Mix honey with black pepper.",
          "**Saline Pharynx Rinse:** Gargle with warm rock-salt water.",
          "**Mulethi (Licorice) Therapy:** Suck on licorice root."
        ], 
        yoga: { name: "Matsyasana (Fish Pose)", image: matsyasanaImg }
      },
      "Wet Cough": { 
        desc: "Chest congestion with thick mucus/phlegm", 
        remedies: [
          "**Golden Turmeric Milk:** Drink milk with turmeric.",
          "**Ajwain Steam Therapy:** Inhale steam from carom seeds.",
          "**Holy Basil Decoction:** Drink Tulsi and clove tea."
        ], 
        yoga: { name: "Ustrasana (Camel Pose)", image: ustrasanaImg }
      },
      "Sore Throat": { 
        desc: "Painful, scratchy irritation in the throat", 
        remedies: [
          "**ACV pH Balance:** Gargle with Apple Cider Vinegar.",
          "**Marshmallow Root Infusion:** Drink root tea.",
          "**Thermal Throat Care:** Strictly consume only warm broths."
        ], 
        yoga: { name: "Simhasana (Lion's Breath)", image: simhasanaImg }
      }
    }
  },

  "Stomach Issues": {
    subTypes: {
      "Constipation": { 
        desc: "Difficulty passing stool or infrequent movements", 
        remedies: [
          "**Triphala Night Protocol:** Take 1 tsp of Triphala in warm water.",
          "**Enzymatic Papaya Flush:** Eat ripe papaya for breakfast.",
          "**Hydration-Fiber Synergy:** Consume soaked raisins."
        ], 
        yoga: { name: "Malasana (Yogi Squat)", image: malasanaImg }
      },
      "Indigestion": { 
        desc: "Heaviness and discomfort after eating", 
        remedies: [
          "**Lemon-Ginger Stimulant:** Drink juice to trigger bile release.",
          "**Cumin Seed Reduction:** Sip 'Jeera' water.",
          "**Mindful Mastication:** Chew every bite until liquid."
        ], 
        yoga: { name: "Ardha Matsyendrasana (Half Fish Pose)", image: ardhaImg }
      },
      "Menstrual Cramps": { 
        desc: "Lower abdominal pain or dull aching during cycles", 
        remedies: [
          "*Sesame Oil Abhyanga:* Massage warm sesame oil clockwise.",
          "*Ajwain Thermal Infusion:* Drink warm water with carom seeds.",
          "*Internal Warming Brew:* Sip ginger-pepper tea."
        ], 
        yoga: { name: "Vajrasana (Thunderbolt Pose)", image: vajrasanaImg }
      }
    }
  },

  "Low Energy / Fatigue": {
    subTypes: {
      "Mental Burnout": { 
        desc: "Cognitive exhaustion and 'brain fog'", 
        remedies: [
          "**Mindfulness Neuro-Reset:** Practice 10 minutes of meditation.",
          "**Magnesium-Rich Fuel:** Snack on pumpkin seeds.",
          "**Blue Light Sanity:** Digital detox 90 minutes before bed."
        ], 
        yoga: { name: "Vrksasana (Tree Pose)", image: vrksasanaImg }
      },
      "Physical Weakness": { 
        desc: "Feeling physically drained or lacking stamina", 
        remedies: [
          "**Ashwagandha Revitalization:** Take powder in warm milk.",
          "**Natural Glucose Boost:** Eat Medjool dates.",
          "**Solar Charging:** Spend 15 minutes in morning sunlight."
        ], 
        yoga: { name: "Surya Namaskar (Sun Salutations)", image: suryaImg }
      },
      "Sleep Deprived": { 
        desc: "Fatigue from poor quality or lack of sleep", 
        remedies: [
          "**Strategic Power Nap:** Take a 20-minute nap before 3:00 PM.",
          "**Caffeine Curfew:** Avoid caffeine after 2:00 PM.",
          "**Evening Adaptogen Tea:** Sip Chamomile tea."
        ], 
        yoga: { name: "Ananda Balasana (Happy Baby Pose)", image: anandaImg }
      }
    }
  },

  "Sleep Issues": {
    subTypes: {
      "Insomnia": { 
        desc: "Difficulty falling or staying asleep", 
        remedies: [
          "**Nutmeg-Infused Milk:** Drink warm milk with nutmeg.",
          "**Padabhyanga (Foot Massage):** Massage soles with Brahmi oil.",
          "**Lavender Olfactory Reset:** Use lavender oil on your pillow."
        ], 
        yoga: { name: "Paschimottanasana (Seated Forward Bend)", image: paschimoImg }
      },
      "Light Sleeper": { 
        desc: "Waking up easily from minor disturbances", 
        remedies: [
          "**White Noise Buffer:** Use a fan to mask environmental sounds.",
          "**Early Supper Protocol:** Finish final meal 3 hours before sleep.",
          "**Thermostatic Optimization:** Keep room between 18-20°C."
        ], 
        yoga: { name: "Supta Matsyendrasana (Supine Twist)", image: suptaTwistImg }
      },
      "Apnea Support": { 
        desc: "Interrupted breathing or heavy snoring", 
        remedies: [
          "**Glossal Toning Exercises:** Practice humming.",
          "**Lateral Sleeping Posture:** Sleep on your side.",
          "**Consistent Rhythm:** Maintain strict sleep schedule."
        ], 
        yoga: { name: "Anulom Vilom (Alternate Nostril Breathing)", image: anulomImg }
      }
    }
  },

  "Body Pain": {
    subTypes: {
      "Joint Stiffness": { 
        desc: "Aching or restricted movement in knees/shoulders", 
        remedies: [
          "**Mahanarayan Oil Therapy:** Massage warm oil for 10 minutes.",
          "**Anti-Inflammatory Spice Mix:** Combine turmeric and pepper.",
          "**Dry Heat Fomentation:** Apply a warm salt-bag."
        ], 
        yoga: { name: "Trikonasana (Triangle Pose)", image: trikonImg }
      },
      "Muscle Soreness": { 
        desc: "Aching after physical exertion or exercise", 
        remedies: [
          "**Epsom Salt Transdermal Relief:** Soak in a warm bath.",
          "**Arnica/Aloe Cooling:** Apply gel to reduce micro-inflammation.",
          "**Anthocyanin Recovery:** Drink tart cherry juice."
        ], 
        yoga: { name: "Kapotasana (Pigeon Pose)", image: kapotaImg }
      },
      "Lower Back Ache": { 
        desc: "Dull or sharp pain in the lumbar region", 
        remedies: [
          "**Orthopedic Alignment:** Place a pillow under your knees.",
          "**Ginger Poultice Application:** Apply grated ginger to lower back.",
          "**Micro-Break Habit:** Stretch 2 mins every half hour."
        ], 
        yoga: { name: "Bitilasana Marjaryasana (Cat-Cow Pose)", image: catcowImg }
      }
    }
  }
};