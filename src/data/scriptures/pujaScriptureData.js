/**
 * Authentic Liturgical Puja & Vedic Yagya Scripture Reader Dataset
 * Sourced from:
 * 1. Shukla Yajurveda Samhita (Vajasaneyi Madhyandina Shakha - Adhyaya 16 Rudradhyaya & Adhyaya 31 Purusha Sukta)
 * 2. Rigveda Samhita (10.90 Purusha Sukta, 7.59 Mahamrityunjaya, 3.62 Gayatri Sukta)
 * 3. Ashvalayana & Katyayana Shrauta and Grihyasutras (Agnihotra & Samidhadhana Vidhi)
 * 4. Shatapatha Brahmana (Kanda 2, Adhyaya 3 - Agnihotra Brahmana)
 * 5. Baudhayana Grihyasutra, Paraskara Paddhati, and Samskara Ganapati
 * 6. Gita Press Gorakhpur (Rudrabhisheka Vidhi, Nitya Karma Puja Prakash, Kalyan Shiva Anka)
 * 7. Chaukhamba Sanskrit Pratishthan (Karmakanda Bhaskara, Shukla Yajurveda Samhita)
 * 8. Shaivam.org, Drik Panchang, WisdomLib, and Vedic Heritage Portal (IGNCA)
 *
 * Covering:
 * - shaiva: Shaiva Puja & Rudrabhisheka (सस्वर रुद्राष्टाध्यायी, पंचामृत अभिषेक, बिल्वाष्टकम्, महामृत्युंजय)
 * - shodashopachara: Shodashopachara Puja Vidhi (१६ पावन वैदिक उपचार 1-to-1 mapped with 16 Purusha Sukta Riks + Puranic Arpan Mantras)
 * - agnihotra: Daily Vedic Agnihotra (सायं व प्रातः होम, समिधाधान, जल-प्रषेचन, गायत्री व पूर्णाहुति)
 */

const shaivaData = {
  label: "शैव पूजन व रुद्राभिषेक पद्धति (शुक्ल यजुर्वेद रुद्राष्टाध्यायी)",
  sourceTotal: "११ अनुवाक • सस्वर रुद्राध्याय • पंचामृत अभिषेक • बिल्वाष्टकम् • महामृत्युंजय",
  editionNote:
    "शुक्ल यजुर्वेद वाजसनेयी संहिता (अध्याय १६) • संस्कार गणपति, गीताप्रेस रुद्राभिषेक विधि एवं चौखम्बा शिवपूजा पद्धति सम्मत सस्वर वैदिक पाठ",
  chapters: [
    {
      id: "shaiva-dhyana",
      title: "प्रथम खण्ड • भगवान् शिव का दिव्य ध्यान, मंगलाचरण एवं शिव गायत्री",
      items: [
        {
          number: 1,
          devanagari:
            "ध्यायेन्नित्यं महेशं रजतगिरिनिभं चारुचंद्रावतंसं\nरत्नाकल्पोज्ज्वलांगं परशुमृगवराभीतिहस्तं प्रसन्नम्।\nपद्मासीनं समंतात् स्तुतममरगणैर्व्याघ्रकृत्तिं वसानं\nविश्वाद्यं विश्वबीजं निखिलभयहरं पंचवक्त्रं त्रिनेत्रम्॥१॥",
          transliteration:
            "dhyāyen-nityaṁ maheśaṁ rajata-giri-nibhaṁ cāru-candrāvataṁsaṁ\nratnākalpojjvalāṅgaṁ paraśu-mṛga-varābhīti-hastaṁ prasannam |\npadmāsīnaṁ samantāt stutam-amara-gaṇair-vyāghra-kṛttiṁ vasānaṁ\nviśvādyaṁ viśva-bījaṁ nikhila-bhaya-haraṁ pañca-vaktraṁ tri-netram || 1 ||",
          hindi:
            "जो कैलास पर्वत के समान उज्ज्वल कान्ति वाले हैं, जिनके मस्तक पर मनोहर चन्द्रमा सुशोभित है, जिनके अंग रत्नों के आभूषणों से देदीप्यमान हैं, जिनके हाथों में परशु, मृगमुद्रा, वरद और अभय मुद्रा है, जो प्रसन्नवदन, व्याघ्रचर्मधारी, देवगणों द्वारा स्तुत्य, जगत के आदि व बीज, समस्त भयों को हरने वाले, पंचमुख और त्रिनेत्र हैं — उन महेश्वर का मैं नित्य ध्यान करता हूँ।",
          english:
            "I perpetually meditate upon Lord Mahesha, radiant as a mountain of silver, adorned with the crescent moon, holding the battle-axe, the deer, and the gestures of bestowing boons and dispelling fear. Seated in the lotus posture, praised by immortals, clad in tiger skin, the primal cause and seed of the universe, with five sacred faces and three eyes.",
          commentary:
            "स्रोत: शिव रहस्य एवं स्कंद पुराण • देवता: सदाशिव • पंचमुख (ईशान, तत्पुरुष, अघोर, वामदेव, सद्योजात) सृष्टि, स्थिति, संहार, तिरोभाव और अनुग्रह के प्रतीक हैं।"
        },
        {
          number: 2,
          devanagari:
            "ॐ नमः॑ शम्भ॒वाय॑ च मयोभ॒वाय॑ च॒ नमः॑ शंक॒राय॑ च मयस्क॒राय॑ च॒\nनमः॑ शि॒वाय॑ च शि॒वत॑राय च॥२॥",
          transliteration:
            "oṃ namaḥ śambhavāya ca mayobhavāya ca namaḥ śaṅkarāya ca mayaskarāya ca |\nnamaḥ śivāya ca śivatarāya ca || 2 ||",
          hindi:
            "जो सुख और आंतरिक शांति के उद्गम हैं, उन शम्भव को नमस्कार। जो लौकिक और पारलौकिक आनंद का विस्तार करते हैं, उन मयोभव को नमस्कार। जो कल्याण करने वाले हैं, उन शंकर को नमस्कार। जो सुख प्रदान करते हैं, उन मयस्कर को नमस्कार। जो स्वयं परम कल्याणकारी शिव हैं और अपने भक्तों को शिवत्व प्रदान करने वाले शिवतर हैं, उन्हें बारंबार नमस्कार।",
          english:
            "Salutations unto Him who is the source of inner peace and cosmic joy; salutations unto Him who bestows auspiciousness and eternal bliss. Salutations unto Shiva, the Auspicious One, and to Shivatar, who is supremely auspicious beyond all duality.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद वाजसनेयी संहिता १६.४१ • यह मंत्र रुद्राष्टाध्यायी का सर्वाधिक प्रसिद्ध और पवित्र कल्याण-मंत्र है।"
        },
        {
          number: 3,
          devanagari:
            "ॐ तत्पुरु॑षाय वि॒द्महे॑ महादे॒वाय॑ धीमहि।\nतन्नो॑ रुद्रः प्रचो॒दया॑त्॥३॥",
          transliteration:
            "oṃ tat-puruṣāya vidmahe mahā-devāya dhīmahi |\ntan-no rudraḥ pracodayāt || 3 ||",
          hindi:
            "हम उस परम पुरुष महादेव को जानते हैं और उनका ध्यान करते हैं। वे संहारक व कल्याणकारी भगवान् रुद्र हमारी बुद्धि व चेतना को सन्मार्ग पर प्रेरित करें।",
          english:
            "May we realize the Supreme Being, the Great God (Mahadeva); let us meditate upon Him. May that cosmic transformer Rudra illumine and guide our intellect.",
          commentary:
            "स्रोत: तैत्तिरीय आरण्यक १०.१ / मैत्रायणी संहिता २.९.१ • यह रुद्र गायत्री मंत्र समस्त प्रकार के विघ्नों का नाश कर आत्मिक बल और मेधा शक्ति प्रदान करता है।"
        }
      ]
    },
    {
      id: "shaiva-panchamrita",
      title: "द्वितीय खण्ड • पंचामृत अभिषेक मन्त्र (दुग्ध, दधि, घृत, मधु, शर्करा एवं महास्नान)",
      items: [
        {
          number: 1,
          devanagari:
            "ॐ पयः॑ पृथि॒व्यां पय॒ ओष॑धीषु॒ पयो॑ दि॒व्यन्तरि॑क्षे॒ पयो॑ धाः।\nपय॑स्वतीः प्र॒दिशः॑ सन्तु॒ मह्य॑म्॥१॥\n(श्री साम्बसदाशिवाय नमः, पयःस्नानं समर्पयामि।)",
          transliteration:
            "oṃ payaḥ pṛthivyāṃ paya oṣadhīṣu payo divy-antarikṣe payo dhāḥ |\npayasvatīḥ pradiśaḥ santu mahyam || 1 ||\n(śrī sāmba-sadāśivāya namaḥ, payaḥ-snānaṁ samarpayāmi |)",
          hindi:
            "हे प्रभु! पृथ्वी पर अमृतमय दुग्ध-रस स्थित हो, औषधियों में पुष्टिप्रद रस व्याप्त हो, द्युलोक और अंतरिक्ष में जीवनदायिनी ऊर्जा स्थापित हो। समस्त दिशाएँ हमारे लिए अमृतमयी और पुष्टिदायक हों। भगवान् शिव को गोदुग्ध अभिषेक समर्पित है।",
          english:
            "May milk-essence reside on earth; may life-giving essence abide in herbs; establish vital essence in the heavens and atmosphere. May all cardinal directions be rich in nourishing blessings unto us. Offering sacred cow-milk bath unto Lord Shiva.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद वाजसनेयी संहिता १८.३६ • दुग्ध अभिषेक चित्त को शांत करता है, सात्विक भाव जगाता है और काय-कष्टों का निवारण करता है।"
        },
        {
          number: 2,
          devanagari:
            "ॐ द॒धि॒क्राव्णो॑ अकारिषं जि॒ष्णोरश्व॑स्य वा॒जिनः॑।\nसु॒र॒भि नो॒ मुखा॑ कर॒त्प्र ण॒ आयूं॑षि तारिषत्॥२॥\n(श्री साम्बसदाशिवाय नमः, दधिस्नानं समर्पयामि।)",
          transliteration:
            "oṃ dadhikrāvṇo akāriṣaṃ jiṣṇor-aśvasya vājinaḥ |\nsurabhi no mukhā karat-pra ṇa āyūṃṣi tāriṣat || 2 ||\n(śrī sāmba-sadāśivāya namaḥ, dadhi-snānaṁ samarpayāmi |)",
          hindi:
            "हम समस्त दिशाओं में विजय प्राप्त करने वाले, तीव्रगामी और सामर्थ्यवान् दधिक्रावा (सूर्य रूपी देव) की स्तुति करते हैं। वे हमारे मुख को सुवासित करें और हमारी आयु को पूर्ण विस्तार दें। भगवान् शिव को पावन दधि (दही) स्नान समर्पित है।",
          english:
            "We chant the praise of Dadhikravan, the swift, victorious, and mighty solar force. May he make our mouths fragrant and prolong our life span into full fruition. Offering sacred curd bath unto Lord Shiva.",
          commentary:
            "स्रोत: ऋग्वेद ४.३९.६ / शुक्ल यजुर्वेद २३.३२ • दधि अभिषेक यश, कीर्ति और संतान सुख की वृद्धि करता है।"
        },
        {
          number: 3,
          devanagari:
            "ॐ घृ॒तं घृ॑तपावानः पिबत॒ वसां॑ वसापावानः पिबता॒न्तरि॑क्षस्य ह॒विर॑सि॒ स्वाहा॑।\nदिशः॑ प्र॒दिश॒ आदि॑शो वि॒दिश॑ उद्दि॑शो दि॒ग्भ्यः स्वाहा॑॥३॥\n(श्री साम्बसदाशिवाय नमः, घृतस्नानं समर्पयामि।)",
          transliteration:
            "oṃ ghṛtaṃ ghṛtapāvānaḥ pibata vasāṃ vasāpāvānaḥ pibatāntarikṣasya havir-asi svāhā |\ndiśaḥ pradiśa ādiśo vidiśa uddiśo digbhyaḥ svāhā || 3 ||\n(śrī sāmba-sadāśivāya namaḥ, ghṛta-snānaṁ samarpayāmi |)",
          hindi:
            "हे घृत का पान करने वाले देवगण! शुद्ध गोघृत को ग्रहण करें। आप अंतरिक्ष की पावन हवि हैं। समस्त दिशाएँ, उपदिशाएँ और विदिशाएँ इस हवि से तृप्त हों। भगवान् सदाशिव को शुद्ध गोघृत अभिषेक समर्पित है।",
          english:
            "O ye divine forces who drink clarified butter, partake of this pure oblation! Thou art the sanctified offering of the atmospheric realm. To all directions and sub-directions be this offering consigned. Offering pure cow ghee bath unto Lord Shiva.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद ६.१९ • घृत अभिषेक तेज, शारीरिक बल और ओजस् की वृद्धि करता है।"
        },
        {
          number: 4,
          devanagari:
            "ॐ मधु॒ वाता॑ ऋताय॒ते मधु॑ क्षरन्ति॒ सिन्ध॑वः। माध्वी॑र्नः स॒न्त्वोष॑धीः॥\nमधु॒ नक्त॑मु॒तोषसो॒ मधु॑म॒त्पार्थि॑वं॒ रजः॑। मधु॒ द्यौर॑स्तु नः पि॒ता॥\nमधु॑मान्नो॒ वन॒स्पति॒र्मधु॑माँ२ अस्तु॒ सूर्यः॑। माध्वी॒र्गावो॑ भवन्तु नः॥४॥\n(श्री साम्बसदाशिवाय नमः, मधुस्नानं समर्पयामि।)",
          transliteration:
            "oṃ madhu vātā ṛtāyate madhu kṣaranti sindhavaḥ | mādhvīr-naḥ santv-oṣadhīḥ ||\nmadhu naktam-utoṣaso madhumat-pārthivaṁ rajaḥ | madhu dyaur-astu naḥ pitā ||\nmadhumān-no vanaspatir-madhumāṃ astu sūryaḥ | mādhvīr-gāvo bhavantu naḥ || 4 ||\n(śrī sāmba-sadāśivāya namaḥ, madhu-snānaṁ samarpayāmi |)",
          hindi:
            "पवन हमारे लिए मधुर और कल्याणकारी बहे। नदियाँ मधुर अमृतमयी जलधारा बहाएँ। औषधियाँ हमारे लिए माधुर्यमयी हों। रात्रि और उषाकाल सुखदायी हों। पृथ्वी की धूली आनंदमयी हो। आकाश रूपी पिता हमें माधुर्य दें। वनस्पति और सूर्य हमारे लिए अमृतदायी हों तथा गौएँ हमारे लिए मधुर दुग्ध देने वाली हों। भगवान् शिव को पवित्र मधु (शहद) स्नान समर्पित है।",
          english:
            "May the winds blow sweetness; may the rivers flow sweetness; may herbs be full of sweetness for us! Sweet be the night and the dawns; sweet be the dust of the earth; sweet be heaven our father! Sweet be the lord of trees to us; sweet be the Sun; sweet may the kine be unto us! Offering pure honey bath unto Lord Shiva.",
          commentary:
            "स्रोत: ऋग्वेद १.९०.६–८ / शुक्ल यजुर्वेद १३.२७–२९ (मधुसूक्त) • मधु अभिषेक वाणी में माधुर्य, आकर्षण और आरोग्य प्रदान करता है।"
        },
        {
          number: 5,
          devanagari:
            "ॐ अ॒पां रस॒मुद्व॑यस॒ꣳ॒ सूर्ये॒ सन्तꣳ॑ स॒माहि॑तम्।\nअ॒पां रस॑स्य॒ यो रस॒स्तं वो॑ गृह्णाम्युत्त॒ममु॑पया॒मगृ॑हीतोऽसीन्द्राय त्वा जुष्टं गृह्णाम्येष ते योनिरिन्द्राय त्वा जुष्टतमम्॥५॥\n(श्री साम्बसदाशिवाय नमः, शर्करास्नानं समर्पयामि।)",
          transliteration:
            "oṃ apāṃ rasam-udvayasaṃ sūrye santaṃ samāhitam |\napāṃ rasasya yo rasas-taṁ vo gṛhṇāmy-uttamam-upayāmagṛhīto'sīndrāya tvā juṣṭaṃ gṛhṇāmyeṣa te yonir-indrāya tvā juṣṭatamam || 5 ||\n(śrī sāmba-sadāśivāya namaḥ, śarkarā-snānaṁ samarpayāmi |)",
          hindi:
            "जलों का जो सर्वोत्तम मधुर रस सूर्यमंडल में समाहित है, उस अमृत रस को हम ग्रहण करते हैं। भगवान् शिव को शुद्ध इक्षुरस / शर्करा (मिश्री) स्नान समर्पित है।",
          english:
            "That supreme essence of the waters which resides united in the solar orb, that most exquisite sweetness do I take for sacred devotion. Offering pure cane sugar bath unto Lord Shiva.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद ९.३ • शर्करा अभिषेक सुख, ऐश्वर्य और दरिद्रता का नाश करता है।"
        },
        {
          number: 6,
          devanagari:
            "ॐ पञ्च नद्यः सरस्वतीमपि यन्ति सस्रोतः।\nसरस्वती तु पञ्चधा सो देशेऽभवत्सरित्॥\nॐ पञ्चामृतं मयानीतं पयो दधि घृतं मधु।\nशर्करा च समायुक्तं स्नानार्थं प्रतिगृह्यताम्॥६॥\n(श्री साम्बसदाशिवाय नमः, पञ्चामृतस्नानं समर्पयामि।)",
          transliteration:
            "oṃ pañca nadyaḥ sarasvatīm-api yanti sasrotaḥ |\nsarasvatī tu pañcadhā so deśe'bhavat-sarit ||\noṃ pañcāmṛtaṁ mayānītaṁ payo dadhi ghṛtaṁ madhu |\nśarkarā ca samāyuktaṁ snānārthaṁ pratigṛhyatām || 6 ||\n(śrī sāmba-sadāśivāya namaḥ, pañcāmṛta-snānaṁ samarpayāmi |)",
          hindi:
            "पाँच पावन नदियाँ अपने-अपने स्रोतों से निकलकर सरस्वती नदी में मिलती हैं और वह सरस्वती देश को पावन करती है। हे प्रभु! दुग्ध, दधि, घृत, मधु और शर्करा से युक्त यह पावन पंचामृत मैं आपके स्नान हेतु लाया हूँ, इसे स्वीकार करें।",
          english:
            "Five sacred rivers flow with their currents into Sarasvati; Sarasvati becomes fivefold to sanctify the realm. O Lord, I have brought this holy Panchamrita composed of milk, curd, ghee, honey, and sugar; graciously accept it for Thy holy bath.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद ३४.११ एवं स्मृति पंचामृत विधान • पंचामृत अभिषेक पंचभूतों की शुद्धि और जीवात्मा के संपूर्ण आध्यात्मिक कायाकल्प का प्रतीक है।"
        },
        {
          number: 7,
          devanagari:
            "ॐ गङ्गे च यमुने चैव गोदावरि सरस्वति।\nनर्मदे सिन्धु कावेरि जलेऽस्मिन् संनिधिं कुरु॥७॥\n(श्री साम्बसदाशिवाय नमः, शुद्धोदकस्नानं समर्पयामि।)",
          transliteration:
            "oṃ gaṅge ca yamune caiva godāvari sarasvati |\nnarmade sindhu kāveri jale'smin saṁnidhiṁ kuru || 7 ||\n(śrī sāmba-sadāśivāya namaḥ, śuddhodaka-snānaṁ samarpayāmi |)",
          hindi:
            "हे गङ्गे, यमुने, गोदावरि, सरस्वति, नर्मदे, सिन्धु और कावेरि! आप सभी पावन नदियाँ इस जल में सान्निध्य करें। भगवान् शिव को इस परम पावन तीर्थजल से शुद्धोदक स्नान समर्पित है।",
          english:
            "O Ganga, Yamuna, Godavari, Sarasvati, Narmada, Sindhu, and Kaveri! Please manifest your holy presence in this water. Offering pure sanctified river water bath unto Lord Shiva.",
          commentary:
            "स्रोत: पद्म पुराण एवं चौखम्बा शिवपूजा पद्धति • पंचामृत के उपरांत शुद्ध गंगाजल से भगवान् का अभिषेक किया जाता है।"
        }
      ]
    },
    {
      id: "shaiva-rudram-namakam",
      title: "तृतीय खण्ड • शुक्ल यजुर्वेद अध्याय १६ (श्रीरुद्राध्याय / नमकम्) सस्वर वैदिक ऋचाएँ",
      items: [
        {
          number: 1,
          devanagari:
            "ॐ नम॑स्ते रु॒द्र म॒न्यव॑ उ॒तो त॒ इष॑वे॒ नमः॑।\nबा॒हुभ्या॑मु॒त ते॒ नमः॑॥१॥",
          transliteration:
            "oṃ namas-te rudra manyava uto ta iṣave namaḥ |\nbāhubhyām-uta te namaḥ || 1 ||",
          hindi:
            "हे संहारक व कल्याणकारी रुद्र! आपके क्रोध (अधर्म व अन्याय के प्रति क्रोध) को नमस्कार है। आपके तीक्ष्ण बाणों को नमस्कार है और आपके दोनों समर्थ भुजाओं को नमस्कार है।",
          english:
            "O Rudra! Salutations unto Thy righteous wrath; salutations unto Thine arrow; and salutations unto both Thy mighty arms!",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद वाजसनेयी संहिता १६.१ / तैत्तिरीय संहिता ४.५.१.१ • ऋषि: परमेष्ठी प्रजापति • देवता: शंभु (रुद्र) • छन्द: अनुष्टुप्। श्रीरुद्रम् का प्रथम मंत्र, जो उग्र स्वरूप को शांत कर कल्याणकारी बनाने की प्रार्थना करता है।"
        },
        {
          number: 2,
          devanagari:
            "या ते॑ रु॒द्र शि॒वा त॒नूरघो॒राऽपा॑पकाशिनी।\nतया॑ नस्त॒नुवा॒ शंत॑मया॒ गिरि॑शंता॒भि चा॑कशीहि॥२॥",
          transliteration:
            "yā te rudra śivā tanūr-aghorā'pāpakāśinī |\ntayā nas-tanuvā śantamayā giriśantābhi cākaśīhi || 2 ||",
          hindi:
            "हे कैलासवासी पर्वत पर आनंद बरसाने वाले प्रभु! आपका जो कल्याणकारी (शिवा), अघोर (अत्यंत शांत) और पापों का नाश कर पुण्य को प्रकाशित करने वाला मंगलमय स्वरूप है — उस परम सुखदायी स्वरूप से हमारी ओर कृपा दृष्टि से देखें।",
          english:
            "O Rudra, Dweller on the sacred peaks who revealest peace! That gracious, benevolent, and sin-dispelling form of Thine — with that most compassionate presence, behold us with grace!",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १६.२ • यह मंत्र भगवान शिव के संहारक रूप से शांत व वरद रूप में रूपांतरण की वैदिक प्रार्थना है।"
        },
        {
          number: 3,
          devanagari:
            "यामिषुं॑ गिरिशंत॒ हस्ते॒ बिभ॒र्ष्यस्त॑वे।\nशि॒वां गि॑रित्र॒ तां कु॑रु॒ मा हिग्ंसीः॒ पुरु॑षं॒ जग॑त्॥३॥",
          transliteration:
            "yām-iṣuṃ giriśanta haste bibharṣy-astave |\nśivāṃ giritra tāṃ kuru mā higṁsīḥ puruṣaṃ jagat || 3 ||",
          hindi:
            "हे पर्वत पर निवास करने वाले शरणागत-रक्षक परमेश्वर! पापियों के संहार हेतु आपने जो बाण हाथ में धारण कर रखा है, उसे हमारे लिए शांत व मंगलमय कर दें। हमारे पुत्र-पौत्रादि परिजनों और समस्त चराचर जगत को उस बाण से अभय प्रदान करें।",
          english:
            "O Mountain-dwelling Protector! The arrow that Thou holdest in Thy hand to discharge, make it auspicious and peaceful; harm not our people nor the living world!",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १६.३ • 'मा हिंसीः पुरुषं जगत्' — संपूर्ण ब्रह्मांड और मानव जाति के लिए रक्षा व वैश्विक शांति की प्रार्थना।"
        },
        {
          number: 4,
          devanagari:
            "शि॒वेन॒ वच॑सा त्वा॒ गिरि॒शाच्छा॑ वदामसि।\nयथा॑ नः॒ सर्व॒मिज्जग॑दय॒क्ष्मꣳ सु॒मना॒ अस॑त्॥४॥",
          transliteration:
            "śivena vacasā tvā giriśācchā vadāmasi |\nyathā naḥ sarvam-ij-jagad-ayakṣmaṁ sumanā asat || 4 ||",
          hindi:
            "हे पर्वत पर स्थित प्रभु! हम आपको प्रसन्न करने हेतु अत्यंत कल्याणकारी और मधुर स्तुति-वचनों से प्रार्थना करते हैं, जिससे कि हमारे परिजन और समस्त संसार रोग-शोक से मुक्त (अयक्ष्म) होकर उत्तम मन वाला (सुमनस) हो।",
          english:
            "With auspicious words do we supplicate Thee, O Lord who dwellest on the heights, so that all our folk and the whole world may be free from disease and of gracious mind.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १६.४ • समस्त प्राणिमात्र के शारीरिक आरोग्य एवं मानसिक शांति की प्रार्थना।"
        },
        {
          number: 5,
          devanagari:
            "अ॒ध्यवो॑चदधिव॒क्ता प्र॑थ॒मो दैव्यो॑ भि॒षक्।\nअहीꣳ॑श्च॒ सर्वांᳵज॒म्भय॒न् सर्वाᳵश्च यातुधा॒न्यः॑॥५॥",
          transliteration:
            "adhy-avocad-adhivaktā prathamo daivyo bhiṣak |\nahīṁś-ca sarvāñ-jambhay-an sarvāś-ca yātudhānyaḥ || 5 ||",
          hindi:
            "वे रुद्र देव हमारे पक्ष में बोलें, जो समस्त भक्तों के प्रथम संरक्षक और देवताओं के परम वैद्य (दैव्य भिषक्) हैं। वे हमारे समस्त सर्पादि विषैले जंतुओं, आधि-व्याधियों और दुष्ट बाधाओं को विनष्ट करें।",
          english:
            "May He speak in our favor, the premier advocate and the first divine physician, crushing all serpents, diseases, and hostile negative forces.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १६.५ • भगवान शिव को वेदों में 'प्रथमो दैव्यो भिषक' (सर्वप्रथम दिव्य चिकित्सक) कहा गया है।"
        },
        {
          number: 6,
          devanagari:
            "असौ यस्ता॒म्रो अ॑रु॒ण उ॒त ब॒भ्रुः सु॑म॒ङ्गलः॑।\nये चे॒माँ रु॒द्रा अ॒भितो॑ दि॒क्षु श्रि॒ताः स॑हस्र॒शोऽवै॑षा॒ꣳ॒ हेड॑ ईमहे॥६॥",
          transliteration:
            "asau yas-tāmro aruṇa uta babhruḥ sumaṅgalaḥ |\nye cemāṃ rudrā abhito dikṣu śritāḥ sahasraśo'vaiṣāṁ heḍa īmahe || 6 ||",
          hindi:
            "वह उदित होता हुआ सूर्य जो ताम्रवर्ण, अरुण (लाल), पिंगल और परम मंगलमय है — वह साक्षात् रुद्र ही है। और जो सहस्रों रुद्र समस्त दिशाओं में स्थित हैं, हम उनकी अप्रसन्नता और क्रोध को शांत करते हैं।",
          english:
            "That Sun rising yonder, copper-red, golden-hued, and supremely auspicious, is verily Rudra Himself. And those thousands of Rudras who abide in all cardinal directions, we appease their righteous wrath.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १६.६ • रुद्र और सूर्य की तादात्म्यता — आदित्य मंडल के मध्य में रुद्र का साक्षात्कार।"
        },
        {
          number: 7,
          devanagari:
            "नमो॒ हिर॑ण्यबाहवे सेना॒न्ये॑ दि॒शां च॒ पत॑ये॒ नमः॑।\nनमो॑ वृ॒क्षेभ्यो॒ हरि॑केशेभ्यः पशू॒नां पत॑ये॒ नमः॑॥७॥",
          transliteration:
            "namo hiraṇya-bāhave senānye diśāṁ ca pataye namaḥ |\nnamo vṛkṣebhyo hari-keśebhyaḥ paśūnāṁ pataye namaḥ || 7 ||",
          hindi:
            "स्वर्णमयी भुजाओं वाले, सेना के अग्रणी नायक और समस्त दिशाओं के स्वामी को नमस्कार। हरित पत्तों रूपी केशों वाले वृक्ष स्वरूप भगवान् को नमस्कार और समस्त जीवों (पशुओं) के रक्षक पशुपति को नमस्कार।",
          english:
            "Salutations to the golden-armed commander of the hosts, the Lord of all quarters. Salutations to the trees with green foliage, and salutations to the Lord of all living beings (Pashupati).",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १६.१७ • प्रकृति और समस्त जीव-जगत में परमात्मा के सर्वव्यापी स्वरूप का नमन।"
        },
        {
          number: 8,
          devanagari:
            "मीढु॑ष्टम॒ शिव॑तम शि॒वो नः॑ सु॒मना॑ भव।\nप॒र॒मे वृ॒क्ष आयु॑धं नि॒धाय॒ कृत्तिं॒ वसा॑न॒ आच॑र॒ पिना॑कं॒ बिभ्र॒दाग॑हि॥८॥",
          transliteration:
            "mīḍhuṣṭama śivatama śivo naḥ sumanā bhava |\nparame vṛkṣa āyudhaṁ nidhāya kṛttiṁ vasāna ācara pinākaṁ bibhrad-āgahi || 8 ||",
          hindi:
            "हे भक्तों पर कृपा की वर्षा करने वालों में श्रेष्ठतम! हे परम कल्याणकारी शिव! आप हमारे प्रति शांत और प्रसन्न मन वाले हों। अपने संहारक आयुधों को दूर ऊँचे वृक्ष पर रखकर, व्याघ्रचर्म धारण कर, केवल कल्याणप्रद पिनाक धनुष लिए हमारे सन्मुख पधारें।",
          english:
            "O Supreme bestower of bountiful grace! O most auspicious Shiva, be Thou benevolent and gracious of mind toward us! Laying aside Thy destructive weapons upon the tallest tree, clad in sacred hide, approach us bearing Thy graceful Pinaka bow.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १६.५१ • भगवान शिव के वरद, सौम्य और शांत रूप का साक्षात्कार करने की प्रार्थना।"
        },
        {
          number: 9,
          devanagari:
            "विकि॑रिद॒ विलो॑हित॒ नम॑स्ते अस्तु भगवः।\nयास्ते॑ स॒हस्रग्ं॑ हे॒तयो॒न्यम॒स्मन्निव॑पन्तु॒ ताः॥९॥",
          transliteration:
            "vikirida vilohita namas-te astu bhagavaḥ |\nyās-te sahasraṁ hetayo'nyam-asman-nivapantu tāḥ || 9 ||",
          hindi:
            "हे क्लेशों को विनष्ट करने वाले! हे विशेष रूप से रक्त-गौर वर्ण वाले प्रभु! हे ऐश्वर्यवान् भगवन्! आपको नमस्कार हो। आपके जो सहस्रों अस्त्र-शस्त्र हैं, वे हमें छोड़कर अन्य अवांछित आसुरी शक्तियों पर प्रहार करें और हमें अभय रखें।",
          english:
            "O Dispeller of suffering, O luminous Rudra, salutations unto Thee, O Lord! May Thy thousands of weapons strike down evil and ignorance, leaving us sheltered in peace.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १६.५२ • रुद्राष्टाध्यायी का उपसंहार मंत्र, जो साधक को रुद्र-कृपा का अभय कवच प्रदान करता है।"
        }
      ]
    },
    {
      id: "shaiva-bilva-arti",
      title: "चतुर्थ खण्ड • बिल्वाष्टकम्, महामृत्युंजय एवं कर्पूर नीराजन आरती",
      items: [
        {
          number: 1,
          devanagari:
            "त्रिदलं त्रिगुणाकारं त्रिनेत्रं च त्रियायुधम्।\nत्रिजन्मपापसंहारं बिल्वपत्रं शिवार्पणम्॥१॥",
          transliteration:
            "tri-dalaṁ tri-guṇākāraṁ tri-netraṁ ca triyāyudham |\ntri-janma-pāpa-saṁhāraṁ bilva-patraṁ śivārpaṇam || 1 ||",
          hindi:
            "जो तीन दलों वाला, तीनों गुणों (सत्व, रज, तम) का स्वरूप, भगवान शिव के तीनों नेत्रों के समान और त्रिशूल रूपी आयुध का प्रतीक है, जो तीन जन्मों के संचित पापों का नाश करने वाला है — ऐसा पावन बिल्वपत्र मैं भगवान् शिव को समर्पित करता हूँ।",
          english:
            "Having three leaflets, embodying the three primal Gunas, resembling the three divine eyes and the sacred Trident, destroying the accumulated sins of three lifetimes — I offer this holy Bilva leaf unto Lord Shiva.",
          commentary:
            "स्रोत: पद्म पुराण, बिल्वाष्टकम् श्लोक १ • बिल्वपत्र के मूल में ब्रह्मा, मध्य में विष्णु और अग्रभाग में सदाशिव का वास माना गया है।"
        },
        {
          number: 2,
          devanagari:
            "त्रिशाखैर्बिल्वपत्रैश्च ह्यच्छिद्रैः कोमलैः शुभैः।\nतव पूजां करिष्यामि एकबिल्वं शिवार्पणम्॥२॥",
          transliteration:
            "tri-śākhair-bilva-patraiś-ca hy-acchidraiḥ komalaiḥ śubhaiḥ |\ntava pūjāṁ kariṣyāmi eka-bilvaṁ śivārpaṇam || 2 ||",
          hindi:
            "तीन शाखाओं वाले, छिद्र-रहित, कोमल और अत्यंत शुभ बिल्वपत्रों द्वारा मैं आपकी पावन पूजा करता हूँ। यह एक बिल्वपत्र भगवान् शिव को सादर समर्पित है।",
          english:
            "With intact, unblemished, tender, and auspicious three-lobed Bilva leaves do I perform Thy worship; this holy Bilva leaf is consecrated unto Lord Shiva.",
          commentary:
            "स्रोत: बिल्वाष्टकम् श्लोक २ • अखंड और कोमल बिल्वपत्र की पूजा में प्रधानता बताई गई है।"
        },
        {
          number: 3,
          devanagari:
            "दर्शनं बिल्ववृक्षस्य स्पर्शनं पापनाशनम्।\nअघोरपापसंहारं एकबिल्वं शिवार्पणम्॥३॥",
          transliteration:
            "darśanaṁ bilva-vṛkṣasya sparśanaṁ pāpa-nāśanam |\naghora-pāpa-saṁhāraṁ eka-bilvaṁ śivārpaṇam || 3 ||",
          hindi:
            "बिल्ववृक्ष का केवल दर्शन और स्पर्श ही घोर पापों का नाश करने वाला है। जो घोर से घोर पापों का संहार करता है, वह बिल्वपत्र मैं भगवान् शिव को समर्पित करता हूँ।",
          english:
            "The very sight of the sacred Bilva tree and its touch destroy sins; dispelling even the direst transgressions, I offer this sacred Bilva leaf unto Lord Shiva.",
          commentary:
            "स्रोत: बिल्वाष्टकम् श्लोक ३ • बिल्ववृक्ष को साक्षात् शिव का स्वरूप माना गया है।"
        },
        {
          number: 4,
          devanagari:
            "काशिDomainनिवासं च कालभैरवदर्शनम्।\nप्रयागे माघस्नानं च एकबिल्वं शिवार्पणम्॥४॥",
          transliteration:
            "kāśikṣetra-nivāsaṁ ca kāla-bhairava-darśanam |\nprayāge māgha-snānaṁ ca eka-bilvaṁ śivārpaṇam || 4 ||",
          hindi:
            "काशी क्षेत्र में निवास करने, कालभैरव के दर्शन करने और प्रयागराज में माघ मास में त्रिवेणी स्नान करने का जो महापुण्य फल मिलता है, वह सब भगवान् शिव को केवल एक बिल्वपत्र समर्पित करने से प्राप्त हो जाता है।",
          english:
            "The monumental merit gained by residing in sacred Kashi, beholding Kala Bhairava, and taking the holy bath at Prayag during Magha — all that is obtained by offering a single Bilva leaf unto Lord Shiva.",
          commentary:
            "स्रोत: बिल्वाष्टकम् श्लोक ४ • तीर्थफल और निष्काम शिवभक्ति की महत्ता।"
        },
        {
          number: 5,
          devanagari:
            "लक्ष्म्याः स्तनत उत्पन्नं महादेवस्य च प्रियम्।\nबिल्ववृक्षं प्रयच्छामि एकबिल्वं शिवार्पणम्॥५॥",
          transliteration:
            "lakṣmyāḥ stanata utpannaṁ mahā-devasya ca priyam |\nbilva-vṛkṣaṁ prayacchāmi eka-bilvaṁ śivārpaṇam || 5 ||",
          hindi:
            "भगवती महालक्ष्मी की तपस्या से प्रादुर्भूत और महादेव को परम प्रिय इस पावन बिल्व के पत्र को मैं प्रभु के चरणों में समर्पित करता हूँ। एक बिल्वपत्र भगवान् शिव को अर्पण है।",
          english:
            "Born of the sacred austerities of Goddess Lakshmi and supremely dear to Mahadeva — I offer this sanctified Bilva leaf unto Lord Shiva.",
          commentary:
            "स्रोत: बिल्वाष्टकम् श्लोक ६ • शिव और शक्ति की अभिन्नता तथा श्रीवृक्ष (बिल्व) की दिव्यता।"
        },
        {
          number: 6,
          devanagari:
            "बिल्वाष्टकमिदं पुण्यं यः पठेच्छिवसन्निधौ।\nसर्वपापविनिर्मुक्तः शिवलोकमवाप्नुयात्॥६॥",
          transliteration:
            "bilvāṣṭakam-idaṁ puṇyaṁ yaḥ paṭhec-chiva-sannidhau |\nsarva-pāpa-vinirmuktaḥ śiva-lokam-avāpnuyāt || 6 ||",
          hindi:
            "जो मनुष्य भगवान् शिव के सान्निध्य में इस पवित्र बिल्वाष्टक का पाठ करता है, वह समस्त पापों से विमुक्त होकर परम पावन शिवलोक को प्राप्त करता है।",
          english:
            "Whoever recites this holy Bilvashtakam in the presence of Lord Shiva becomes liberated from all sins and attains the blissful realm of Shiva.",
          commentary:
            "स्रोत: बिल्वाष्टकम् फलश्रुति • बिल्वाष्टक पाठ शिव पूजन का अनिवार्य अंग है।"
        },
        {
          number: 7,
          devanagari:
            "ॐ त्र्य॑म्बकं यजामहे सुग॒न्धिं पु॑ष्टि॒वर्ध॑नम्।\nउ॒र्वा॒रु॒कमि॑व॒ बन्ध॑नान्मृ॒त्योर्मु॑क्षीय॒ मामृता॑त्॥७॥",
          transliteration:
            "oṃ try-ambakaṃ yajāmahe sugandhiṃ puṣṭi-vardhanam |\nurvārukam-iva bandhanān-mṛtyor-mukṣīya māmṛtāt || 7 ||",
          hindi:
            "हम तीन नेत्रों वाले, दिव्य आध्यात्मिक सुगंध से युक्त और समस्त प्राणियों का पोषण व पुष्टि करने वाले भगवान् शिव की उपासना करते हैं। जिस प्रकार पका हुआ खरबूजा अपनी बेल के बंधन से अनायास मुक्त हो जाता है, उसी प्रकार हम मृत्यु के भय और संसार-बंधन से मुक्त होकर अमरत्व (मोक्ष) को प्राप्त हों।",
          english:
            "We adore the Three-Eyed Lord, fragrant and augmenter of nourishment! Even as a ripe cucumber is severed effortlessly from its bond to the stalk, may we be liberated from the bondage of mortality unto immortality.",
          commentary:
            "स्रोत: ऋग्वेद ७.५९.१२ / शुक्ल यजुर्वेद ३.६० • ऋषि: वसिष्ठ मैत्रावरुणि • देवता: त्र्यम्बक रुद्र • छन्द: अनुष्टुप्। महामृत्युंजय मंत्र समस्त अकाल मृत्यु, महारोग और भय का निवारण करने वाला वेदोक्त संजीवनी महामंत्र है।"
        },
        {
          number: 8,
          devanagari:
            "कर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम्।\nसदा वसन्तं हृदयारविन्दे भवं भवानीसहितं नमामि॥८॥",
          transliteration:
            "karpūra-gauraṁ karuṇāvatāraṁ saṁsāra-sāraṁ bhujagendra-hāram |\nsadā vasantaṁ hṛdayāravinde bhavaṁ bhavānī-sahitaṁ namāmi || 8 ||",
          hindi:
            "जो कर्पूर के समान परम श्वेत वर्ण वाले, साक्षात् करुणा के अवतार, संपूर्ण संसार के सार-तत्व और सर्पराज वासुकि का हार धारण करने वाले हैं। जो भक्तों के हृदय-कमल में सदा निवास करते हैं — उन देवाधिदेव महादेव को माता भवानी (पार्वती) सहित मैं सादर नमन करता हूँ।",
          english:
            "Pure white as camphor, the very incarnation of boundless compassion, the ultimate essence of existence, wearing the serpent king as a garland; forever dwelling in the lotus of the heart — unto that Supreme Being along with Divine Mother Bhavani, I bow in reverence.",
          commentary:
            "स्रोत: शिवरहस्य एवं यजुर्वेद परम्परा • आरती के उपरांत कर्पूर प्रज्ज्वलन के समय गाया जाने वाला सर्वप्रसिद्ध मंगलाचरण श्लोक।"
        }
      ]
    }
  ]
};

const shodashopacharaData = {
  label: "षोडशोपचार पूजन विधि (१६ पावन वैदिक उपचार • पुरुष सूक्त सम्मत)",
  sourceTotal: "१६ उपचार मन्त्र • ऋग्वेद १०.९० / शुक्ल यजुर्वेद ३१ एवं स्मृति पद्धति",
  editionNote:
    "ऋग्वेद (१०.९०) एवं शुक्ल यजुर्वेद (अध्याय ३१) पुरुष सूक्त • बौधायन गृह्यसूत्र, पारस्कर पद्धति एवं गीताप्रेस नित्यकर्म पूजाप्रकाश सम्मत शास्त्रोक्त षोडशोपचार विधान",
  chapters: [
    {
      id: "upachara-1-4",
      title: "प्रथम खण्ड • उपचार १–४: ध्यान-आवाहन, आसन, पाद्य एवं अर्घ्य",
      items: [
        {
          number: 1,
          devanagari:
            "ॐ स॒हस्र॑शीर्षा॒ पुरु॑षः सहस्रा॒क्षः स॒हस्र॑पात्।\nस भूमिं॑ वि॒श्वतो॑ वृ॒त्वात्य॑तिष्ठद्दशाङ्गु॒लम्॥१॥\n(उपचार १: ॐ भूर्भुवः स्वः श्री भगवते नमः, ध्यायामि, आवाहयामि। आगच्छ भगवन् देव स्थाने चात्र स्थिरो भव।)",
          transliteration:
            "oṃ sahasra-śīrṣā puruṣaḥ sahasrākṣaḥ sahasra-pāt |\nsa bhūmiṃ viśvato vṛtvāty-atiṣṭhad-daśāṅgulam || 1 ||\n(upacāra 1: oṃ bhūr-bhuvaḥ svaḥ śrī bhagavate namaḥ, dhyāyāmi, āvāhayāmi |)",
          hindi:
            "वह परम पुरुष सहस्रों सिरों, सहस्रों नेत्रों और सहस्रों चरणों वाला है। वह समस्त ब्रह्मांड और पृथ्वी को चारों ओर से व्याप्त करके दस अंगुल और विस्तृत होकर स्थित है। हे प्रभु! इस पावन वेदी पर आपका ध्यान कर सस्नेह आवाहन करते हैं।",
          english:
            "The Supreme Being has thousands of heads, thousands of eyes, and thousands of feet. Pervading the earth and the cosmos on all sides, He transcends it by ten fingers' breadth. Meditating upon the Divine, we invoke Thy holy presence unto this altar.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.१ / शुक्ल यजुर्वेद ३१.१ (पुरुष सूक्त ऋचा १) • उपचार १: ध्यान एवं आवाहन — परमात्मा की विराट चेतना को पूजन स्थल पर जाग्रत करना।"
        },
        {
          number: 2,
          devanagari:
            "पुरु॑ष ए॒वेदꣳ सर्वं॒ यद्भू॒तं यच्च॒ भव्य॑म्।\nउ॒तामृ॑त॒त्वस्येशcode>ानो॒ यदन्ने॑नाति॒रोह॑ति॥२॥\n(उपचार २: श्री भगवते नमः, दिव्य-रत्न-समायुक्तं सुवर्ण-सिंहासनम्। आसनार्थे अक्षतान् पुष्पं च समर्पयामि।)",
          transliteration:
            "puruṣa evedaṁ sarvaṁ yad-bhūtaṁ yacca bhavyam |\nutāmṛtatvasyeśāno yad-annenātirohati || 2 ||\n(upacāra 2: śrī bhagavate namaḥ, āsanārthe akṣatān puṣpaṁ ca samarpayāmi |)",
          hindi:
            "जो कुछ भूतकाल में था और जो भविष्य में होने वाला है, वह सब परम पुरुष ही है। वह अमरत्व का स्वामी है। हे प्रभु! आपके आदर सत्कार हेतु हम स्वर्ण-सिंहासन स्वरूप अक्षत, पुष्प व पावन आसन समर्पित करते हैं।",
          english:
            "This entire universe is indeed the Supreme Spirit — that which was and that which is yet to be. He is the Lord of immortality. O Lord, we offer this sanctified seat (Asana) represented by sacred rice grains and blossoms.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.२ / शुक्ल यजुर्वेद ३१.२ • उपचार २: आसन — देवता को हृदय के सर्वोच्च स्थान पर विराजमान करने का संकल्प।"
        },
        {
          number: 3,
          devanagari:
            "ए॒तावा॑नस्य महि॒मातो॒ ज्यायाँ॑श्च॒ पूरु॑षः।\nपादो॑ऽस्य॒ विश्वा॑ भू॒तानि॑ त्रि॒पाद॑स्या॒मृतं॑ दि॒वि॥३॥\n(उपचार ३: श्री भगवते नमः, गङ्गादिसर्वतीर्थेभ्यो मया पानीयमाहृतम्। पादयोः पाद्यं समर्पयामि।)",
          transliteration:
            "etāvān-asya mahimāto jyāyāṁś-ca pūruṣaḥ |\npādo'sya viśvā bhūtāni tripād-asyāmṛtaṁ divi || 3 ||\n(upacāra 3: śrī bhagavate namaḥ, pādayoḥ pādyaṁ samarpayāmi |)",
          hindi:
            "यह दृश्यमान जगत इस परम पुरुष की महिमा का केवल एक अंश (पाद) है, उनके तीन अंश द्युलोक में अमृतमय स्वरूप में प्रतिष्ठित हैं। हे प्रभु! आपके चरणों के प्रक्षालन हेतु हम पावन तीर्थ-जल रूपी पाद्य समर्पित करते हैं।",
          english:
            "Such is His cosmic grandeur; yet the Supreme Spirit is greater still. All beings constitute but one-fourth of Him; His three-fourths immortal nature abides in the transcendental realms. Offering pure foot-washing water (Padya) at Thy lotus feet.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.३ / शुक्ल यजुर्वेद ३१.३ • उपचार ३: पाद्य — तीर्थजल व चंदन मिश्रित जल से चरणों की सेवा।"
        },
        {
          number: 4,
          devanagari:
            "त्रि॒पादूर्ध्व उदै॒त्पुरु॑षः॒ पादो॑ऽस्ये॒हाभ॑व॒त्पुनः॑।\nततो॒ विष्व॒ङ् व्य॑क्रामत्साशनानश॒ने अ॒भि॥४॥\n(उपचार ४: श्री भगवते नमः, गन्धपुष्पाक्षतैर्युक्तं शङ्खपात्रस्थितं जलम्। हस्तयोः अर्घ्यं समर्पयामि।)",
          transliteration:
            "tripād-ūrdhva udait-puruṣaḥ pādo'syehābhavat-punaḥ |\ntato viṣvaṅ vyakrāmat-sāśanānaśane abhi || 4 ||\n(upacāra 4: śrī bhagavate namaḥ, hastayoḥ arghyaṁ samarpayāmi |)",
          hindi:
            "तीन अंशों से परम पुरुष ऊर्ध्वलोक में प्रतिष्ठित हुए और उनका एक अंश यहाँ बारंबार प्रकट हुआ। उन्होंने चेतन और अचेतन दोनों प्रकार के लोकों को व्याप्त किया। हे प्रभु! आपके हस्त-प्रक्षालन एवं आदर हेतु हम गंध, पुष्प, अक्षत मिश्रित अर्घ्य जल समर्पित करते हैं।",
          english:
            "With three parts the Supreme Spirit ascended upward; one part remained here to manifest again and again. Thence He expanded in all directions over that which partakes of food and that which does not. Offering fragrant Arghya water for welcoming the Divine.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.४ / शुक्ल यजुर्वेद ३१.४ • उपचार ४: अर्घ्य — शंख अथवा ताम्रपात्र में पुष्प, गंध, दूर्वा, कुशा से युक्त जल द्वारा सम्मान।"
        }
      ]
    },
    {
      id: "upachara-5-8",
      title: "द्वितीय खण्ड • उपचार ५–८: आचमनीय, स्नान, वस्त्र एवं यज्ञोपवीत",
      items: [
        {
          number: 5,
          devanagari:
            "तस्मा॑द्वि॒राड॑जायत वि॒राजो॒ अधि॒ पूरु॑षः।\nस जा॒तो अत्य॑रिच्यत प॒श्चाद्भूमि॒मथो॑ पु॒रः॥५॥\n(उपचार ५: श्री भगवते नमः, कर्पूरेण सुगन्धेन वासितं निर्मलं जलम्। मुखे आचमनीयं समर्पयामि।)",
          transliteration:
            "tasmād-virāḍ-ajāyata virājo adhi pūruṣaḥ |\nsa jāto atyaricyata paścād-bhūmim-atho puraḥ || 5 ||\n(upacāra 5: śrī bhagavate namaḥ, mukhe ācamanīyaṁ samarpayāmi |)",
          hindi:
            "उस परम पुरुष से विराट् ब्रह्मांड उत्पन्न हुआ और विराट् के अधिष्ठाता रूप में पुनः पुरुष प्रकट हुए। उन्होंने आगे और पीछे समस्त भूमियों को आलोकित किया। हे प्रभु! मुख-शुद्धि एवं आंतरिक तृप्ति हेतु हम सुगंधित आचमन जल समर्पित करते हैं।",
          english:
            "From Him was born the cosmic Virat; and from Virat arose the Purusha. Born, He extended beyond the earth, both behind and before. Offering pure scented sipping water (Achamaniya) for oral purification.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.५ / शुक्ल यजुर्वेद ३१.५ • उपचार ५: आचमनीय — शीतल, सुगंधित कर्पूरयुक्त जल द्वारा आचमन।"
        },
        {
          number: 6,
          devanagari:
            "यत्पुरु॑षेण ह॒विषा॑ दे॒वा य॒ज्ञमत॑न्वन्त।\nव॒स॒न्तो अ॑स्यासी॒दाज्यं॑ ग्री॒ष्म इ॒ध्मः श॒रद्ध॒विः॥६॥\n(उपचार ६: श्री भगवते नमः, मन्दाकिन्यास्तु यद्वारि सर्वपापहरं शुभम्। स्नानं समर्पयामि।)",
          transliteration:
            "yat-puruṣeṇa haviṣā devā yajñam-atanvanta |\nvasanto asyāsīd-ājyaṁ grīṣma idhmaḥ śarad-dhaviḥ || 6 ||\n(upacāra 6: śrī bhagavate namaḥ, snānaṁ samarpayāmi |)",
          hindi:
            "जब देवताओं ने उस परम पुरुष रूपी हवि से मानसिक यज्ञ का विस्तार किया, तब वसंत ऋतु उसका घृत बनी, ग्रीष्म ऋतु समिधा बनी और शरद् ऋतु हवि बनी। हे प्रभु! गंगा, यमुना आदि समस्त पावन नदियों के अमृत तुल्य जल से आपको स्नान समर्पित है।",
          english:
            "When the gods performed sacrifice with the Supreme Being as the oblation, spring was the clarified butter, summer the sacred wood, and autumn the sacrificial offering. Offering sanctified ceremonial bath (Snana) with waters of holy rivers.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.६ / शुक्ल यजुर्वेद ३१.६ • उपचार ६: स्नान — पंचामृत (दूध, दही, घी, शहद, खांड) एवं शुद्ध गंगाजल से अभिषेक।"
        },
        {
          number: 7,
          devanagari:
            "तं य॒ज्ञं ब॒र्हिषि॒ प्रौक्षन्॒ पुरु॑षं जा॒तम॑ग्र॒तः।\nतेन॑ दे॒वा अय॑जन्त सा॒ध्या ऋष॑यश्च॒ ये॥७॥\n(उपचार ७: श्री भगवते नमः, शीतवातोष्णसंत्राणं लज्जाया रक्षणं परम्। वस्त्रोपवस्त्रं समर्पयामि।)",
          transliteration:
            "taṁ yajñaṁ barhiṣi praukṣan puruṣaṁ jātam-agrataḥ |\ntena devā ayajanta sādhyā ṛṣayaś-ca ye || 7 ||\n(upacāra 7: śrī bhagavate namaḥ, vastropavastraṁ samarpayāmi |)",
          hindi:
            "सर्वप्रथम प्रकट हुए उस परम पुरुष रूपी यज्ञ का देवताओं, साध्यों और ऋषियों ने कुशा के आसन पर प्रोक्षण किया। हे प्रभु! आपकी देह की शोभा एवं मर्यादा हेतु हम दिव्य पीताम्बर व पावन वस्त्र-उपवस्त्र समर्पित करते हैं।",
          english:
            "They sprinkled with holy water on the sacrificial grass that Purusha born in the beginning. With Him the deities, the Sadhyas, and the Rishis sacrificed. Offering sacred garments and raiment (Vastra & Upavastra) unto the Lord.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.७ / शुक्ल यजुर्वेद ३१.७ • उपचार ७: वस्त्र — कपास, रेशम अथवा पीत वस्त्र का अर्पण।"
        },
        {
          number: 8,
          devanagari:
            "तस्मा॑द्य॒ज्ञात्स॑र्व॒हुतः॒ संभृ॑तं पृषदा॒ज्यम्।\nप॒शूꣳस्ताँश्च॑क्रे वाय॒व्यानार॒ण्या ग्रा॒म्याश्च॒ ये॥८॥\n(उपचार ८: श्री भगवते नमः, यज्ञोपवीतं परमं पवित्रं प्रजापतेर्यत्सहजं पुरस्तात्। आयुष्यमग्र्यं प्रतिमुञ्च शुभ्रं यज्ञोपवीतं बलमस्तु तेजः। यज्ञोपवीतं समर्पयामि।)",
          transliteration:
            "tasmād-yajñāt-sarvahutaḥ saṁbhṛtaṁ pṛṣad-ājyam |\npaśūṁs-tāṁś-cakre vāyavyān-āraṇyā grāmyāś-ca ye || 8 ||\n(upacāra 8: śrī bhagavate namaḥ, yajñopavītaṁ paramaṁ pavitraṁ prajāpater-yat-sahajaṁ purastāt | āyuṣyam-agryaṁ pratimuñca śubhraṁ yajñopavītaṁ balam-astu tejaḥ | yajñopavītaṁ samarpayāmi |)",
          hindi:
            "उस सर्वहुत यज्ञ से दधिमिश्रित घृत एकत्र हुआ और उससे वायु, वन और ग्राम के पशु उत्पन्न हुए। प्रजापति के साथ सर्वप्रथम अनादिकाल से प्रकट हुआ यज्ञोपवीत परम पवित्र है। हे प्रभु! आपकी सेवा में हम यह पावन त्रिसूत्रीय यज्ञोपवीत समर्पित करते हैं।",
          english:
            "From that universal sacrifice was gathered the mingled curd and butter, creating animals of air, forest, and village. The sacred thread is supremely pure, born alongside Prajapati in eternity. Offering the consecrated sacred thread (Yajnopavita) unto the Deity.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.८ / शुक्ल यजुर्वेद ३१.८ एवं पारस्कर गृह्यसूत्र २.२ • उपचार ८: यज्ञोपवीत — देवऋण, ऋषिऋण और पितृऋण से मुक्ति का प्रतीक।"
        }
      ]
    },
    {
      id: "upachara-9-12",
      title: "तृतीय खण्ड • उपचार ९–१२: गन्ध-चन्दन, पुष्प-माला, धूप एवं दीप",
      items: [
        {
          number: 9,
          devanagari:
            "तस्मा॑द्य॒ज्ञात्स॑र्व॒हुत॒ ऋचः॒ सामा॑नि जज्ञिरे।\nछन्दाँ॑सि जज्ञिरे॒ तस्मा॒द्यजु॒स्तस्मा॑दजायत॥९॥\n(उपचार ९: श्री भगवते नमः, श्रीखण्डं चन्दनं दिव्यं गन्धाढ्यं सुमनोहरम्। विलेपनार्थे गन्धं चन्दनं समर्पयामि।)",
          transliteration:
            "tasmād-yajñāt-sarvahuta ṛcaḥ sāmāni jajñire |\nchandāṁsi jajñire tasmād-yajus-tasmād-ajāyata || 9 ||\n(upacāra 9: śrī bhagavate namaḥ, gandhaṁ vilepanārthe candanaṁ samarpayāmi |)",
          hindi:
            "उस सर्वहुत यज्ञ से ऋग्वेद की ऋचाएँ और सामवेद के साम प्रकट हुए। उसी से छंद उत्पन्न हुए और उसी से यजुर्वेद का प्राकट्य हुआ। हे प्रभु! आपकी देह पर शीतल लेपन हेतु हम मलयगिरि का सुगंधित चंदन, कुंकुम और अष्टगंध समर्पित करते हैं।",
          english:
            "From that all-inclusive sacrifice were born the Rigveda verses and the Samaveda chants; from it arose the sacred metres and the Yajurveda. Offering fragrant Malayagiri sandalwood paste, kumkum, and ashtagandha (Gandha) for divine adornment.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.९ / शुक्ल यजुर्वेद ३१.९ • उपचार ९: गंध — अनामिका अंगुली से भगवान् को त्रिपुंड्र अथवा तिलक लगाना।"
        },
        {
          number: 10,
          devanagari:
            "तस्मा॒दश्वा॑ अजायन्त॒ ये के चो॑भ॒याद॑तः।\nगावो॑ ह जज्ञिरे॒ तस्मा॒त्तस्मा॑ज्जा॒ता अ॑जा॒वयः॑॥१०॥\n(उपचार १०: श्री भगवते नमः, माल्यादीनि सुगन्धीनि मालत्यादीनि वै प्रभो। पूजार्थं पुष्पाणि पुष्पमालां च समर्पयामि।)",
          transliteration:
            "tasmād-aśvā ajāyanta ye ke cobhayādataḥ |\ngāvo ha jajñire tasmāt-tasmāj-jātā ajāvayaḥ || 10 ||\n(upacāra 10: śrī bhagavate namaḥ, puṣpāṇi puṣpamālāṁ ca samarpayāmi |)",
          hindi:
            "उस यज्ञ से दोनों ओर दाँतों वाले अश्व उत्पन्न हुए। उसी से गौएँ उत्पन्न हुईं और उसी से बकरियाँ व भेड़ें उत्पन्न हुईं। हे प्रभु! आपके चरणों में हम सुगंधित ऋतु-पुष्प, बिल्वपत्र, तुलसीदल और पुष्पमाला समर्पित करते हैं।",
          english:
            "From that sacrifice horses were born and all animals with two rows of teeth; cows were born from it, and from it sprang goats and sheep. Offering fragrant blossoms, garlands, sacred Bilva, and Tulsi leaves (Pushpa) at the divine feet.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.१० / शुक्ल यजुर्वेद ३१.१० • उपचार १०: पुष्प — हृदय की निष्कपट भक्ति, समर्पण और कोमलता का प्रतीक।"
        },
        {
          number: 11,
          devanagari:
            "यत्पुरु॑षं॒ व्यद॑धुः कति॒धा व्य॑कल्पयन्।\nमुखं॒ किम॑स्य॒ कौ बा॒हू कावू॒रू पादा॑वुच्येते॥११॥\n(उपचार ११: श्री भगवते नमः, वनस्पतिरसोद्भूतो गन्धाढ्यो गन्ध उत्तमः। आघ्रेयः सर्वदेवानां धूपं आघ्रापयामि।)",
          transliteration:
            "yat-puruṣaṁ vyadadhuḥ katidhā vyakalpayan |\nmukhaṁ kim-asya kau bāhū kāv-ūrū pādāv-ucyete || 11 ||\n(upacāra 11: śrī bhagavate namaḥ, dhūpaṁ āghrāpayāmi |)",
          hindi:
            "जब ऋषियों ने उस विराट् पुरुष की संकल्पना की, तो उन्हें कितने रूपों में कल्पित किया? उनका मुख क्या था, उनकी भुजाएँ कौन थीं, उनकी जंघाएँ और चरण क्या कहलाए? हे प्रभु! वनस्पतियों के दिव्य रस, गुग्गुल और चंदन से निर्मित पावन धूप हम आपको अर्पित करते हैं।",
          english:
            "When they visualized the Purusha, into how many portions did they divide Him? What was His mouth, what were His arms, what were His thighs and His feet called? Offering natural fragrant herbal incense (Dhupa) created from sacred resins unto the Lord.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.११ / शुक्ल यजुर्वेद ३१.११ • उपचार ११: धूप — प्राणवायु और अंतःकरण की शुद्धि का प्रतीक।"
        },
        {
          number: 12,
          devanagari:
            "ब्रा॒ह्म॒णो॑ऽस्य॒ मुख॑मासीद् बा॒हू रा॑ज॒न्यः॑ कृ॒तः।\nऊ॒रू तद॑स्य॒ यद्वैश्यः॑ प॒द्भ्यां शू॒द्रो अ॑जायत॥१२॥\n(उपचार १२: श्री भगवते नमः, साज्यं च वर्तिसंयुक्तं वह्निना योजितं मया। दीपं दर्शयामि त्रैलोक्यतिमिरापहम्।)",
          transliteration:
            "brāhmaṇo'sya mukham-āsīd bāhū rājanyaḥ kṛtaḥ |\nūrū tad-asya yad-vaiśyaḥ padbhyāṁ śūdro ajāyata || 12 ||\n(upacāra 12: śrī bhagavate namaḥ, dīpaṁ darśayāmi |)",
          hindi:
            "ब्राह्मण (ज्ञान शक्ति) उस विराट् पुरुष का मुख हुए, क्षत्रिय (रक्षा शक्ति) उनकी भुजाएँ बने, वैश्य (पोषण शक्ति) उनकी जंघाएँ बने और शूद्र (श्रम शक्ति) उनके चरण बने। हे ज्ञानस्वरूप प्रभु! अज्ञान के अंधकार को मिटाने वाला शुद्ध गोघृत का ज्योतिर्मय दीपक हम आपको समर्पित करते हैं।",
          english:
            "The Brahmana was His mouth; the Kshatriya was made His arms; His thighs were the Vaishya; from His feet the Shudra was born. Offering the illuminating lamp (Dipa) fed with pure clarified butter, dispelling all darkness across the three worlds.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.१२ / शुक्ल यजुर्वेद ३१.१२ • उपचार १२: दीप — आत्म-साक्षात्कार, विवेक और ईश्वरीय ज्योति का प्रतीक।"
        }
      ]
    },
    {
      id: "upachara-13-16",
      title: "चतुर्थ खण्ड • उपचार १३–१६: नैवेद्य, ताम्बूल, आरती एवं पुष्पाञ्जलि",
      items: [
        {
          number: 13,
          devanagari:
            "च॒न्द्रमा॒ मन॑सो जा॒तश्चक्षोः॒ सूर्यो॑ अजायत।\nमुखा॒दिन्द्र॑श्चा॒ग्निश्च॑ प्रा॒णाद्वा॒युर॑जायत॥१३॥\n(उपचार १३: श्री भगवते नमः, शर्कराखण्डखाद्यानि दधिक्षीरघृतानि च। नैवेद्यं निवेदयामि। ॐ प्राणाय स्वाहा, ॐ अपानाय स्वाहा, ॐ व्यानाय स्वाहा, ॐ उदानाय स्वाहा, ॐ समानाय स्वाहा।)",
          transliteration:
            "candramā manaso jātaś-cakṣoḥ sūryo ajāyata |\nmukhād-indraś-cāgniś-ca prāṇād-vāyur-ajāyata || 13 ||\n(upacāra 13: śrī bhagavate namaḥ, naivedyaṁ nivedayāmi |)",
          hindi:
            "उस परम पुरुष के मन से चन्द्रमा उत्पन्न हुए, नेत्रों से सूर्य प्रकट हुए, मुख से इन्द्र और अग्नि का प्राकट्य हुआ तथा प्राणों से वायु देव उत्पन्न हुए। हे सर्वपोषक प्रभु! खीर, मिष्ठान्न, फल और सात्विक भोग रूपी नैवेद्य हम आपको श्रद्धा से अर्पित करते हैं।",
          english:
            "The Moon was born from His mind; the Sun from His eyes; Indra and Agni from His mouth; and Vayu from His breath. Offering wholesome satvik food, fruits, and sweets (Naivedya) with oblations unto the five vital pranas.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.१३ / शुक्ल यजुर्वेद ३१.१३ • उपचार १३: नैवेद्य — पंचप्राणों (प्राण, अपान, व्यान, उदान, समान) को आहुति देकर भोजन का ईश्वरीकरण करना।"
        },
        {
          number: 14,
          devanagari:
            "नाभ्या॑ आसीद॒न्तरि॑क्षं शी॒र्ष्णो द्यौः सम॑वर्तत।\nप॒द्भ्यां भूमि॒र्दिशः॒ श्रोत्रा॒त्तथा॑ लो॒काँ२ अ॑कल्पयन्॥१४॥\n(उपचार १४: श्री भगवते नमः, पूगीफलं महद्दिव्यं नागवल्लीदलैर्युतम्। एलादिचूर्णसंयुक्तं ताम्बूलं समर्पयामि।)",
          transliteration:
            "nābhyā āsīd-antarikṣaṁ śīrṣṇo dyauḥ samavartata |\npadbhyāṁ bhūmir-diśaḥ śrotrāt-tathā lokāṁ akalpayan || 14 ||\n(upacāra 14: śrī bhagavate namaḥ, tāmbūlaṁ samarpayāmi |)",
          hindi:
            "उनकी नाभि से अंतरिक्ष प्रकट हुआ, सिर से द्युलोक का विस्तार हुआ, चरणों से पृथ्वी और कानों से दिशाएँ उत्पन्न हुईं। इस प्रकार ऋषियों ने समस्त लोकों की रचना की। सुपारी, पान का पत्ता, इलायची और लौंग से युक्त यह पावन ताम्बूल भोजनोपरांत मुख-शुद्धि हेतु स्वीकार करें।",
          english:
            "From His navel arose the firmament; from His head the heavens evolved; from His feet the earth, and from His ears the cardinal directions. Accept this divine betel leaf prepared with betel nut, fragrant cardamom, and cloves (Tambula) for post-prandial refreshment.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.१४ / शुक्ल यजुर्वेद ३१.१४ • उपचार १४: ताम्बूल — भोजन के पाचन, मुख-सुगंधि और तृप्ति का समर्पण।"
        },
        {
          number: 15,
          devanagari:
            "स॒प्तास्या॑सन्परि॒धय॒स्त्रिः स॒प्त स॒मिधः॑ कृ॒ताः।\nदे॒वा यद्य॒ज्ञं त॑न्वा॒ना अब॑ध्न॒न् पुरु॑षं प॒शुम्॥१५॥\n(उपचार १५: श्री भगवते नमः, कदलीगर्भसम्भूतं कर्पूरं तु प्रदीपितम्। आरार्तिकमहं कुर्वे पश्य मे वरदो भव। नीराजनं कर्पूर-आरतीं समर्पयामि।)",
          transliteration:
            "saptāsyāsan-paridhayas-triḥ sapta samidhaḥ kṛtāḥ |\ndevā yad-yajñaṁ tanvānā abadhnan puruṣaṁ paśum || 15 ||\n(upacāra 15: śrī bhagavate namaḥ, karpūra-nīrājanaṁ āratīṁ samarpayāmi |)",
          hindi:
            "इस यज्ञ की सात परिधियाँ (छंद) थीं और इक्कीस (तीन गुना सात = १२ मास + ५ ऋतु + ३ लोक + १ सूर्य) समिधाएँ बनाई गईं, जब देवताओं ने उस विराट् पुरुष को पशु रूप में बांधकर यज्ञ का विस्तार किया। प्रज्वलित कर्पूर की यह पावन ज्योति समस्त अविद्या का नाश करने वाली है। हे प्रभु! मैं आपकी मंगल आरती करता हूँ, मुझ पर प्रसन्न होकर वरदान दें।",
          english:
            "Seven were its enclosing sticks; thrice seven were made its fuel logs, when the deities, expanding the sacrifice, bound the Purusha as the victim. This radiant flame of burning camphor destroys all ignorance without residue. O Lord, I perform Thy auspicious waving of lights (Aarti); look upon me and bestow Thy benediction.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.१५ / शुक्ल यजुर्वेद ३१.१५ एवं स्कंद पुराण • उपचार १५: नीराजन / आरती — जीवात्मा का अहंकार भस्म होकर ईश्वर की ज्योति में विलीन होने का प्रतीक।"
        },
        {
          number: 16,
          devanagari:
            "य॒ज्ञेन॑ य॒ज्ञम॑यजन्त दे॒वास्तानि॒ धर्मा॑णि प्रथ॒मान्या॑सन्।\nते ह॒ नाकं॑ महि॒मानः॑ सचन्त॒ यत्र॒ पूर्वे॑ सा॒ध्याः सन्ति॑ दे॒वाः॥१६॥\n(उपचार १६: श्री भगवते नमः, यानि कानि च पापानि जन्मान्तरकृतानि च। तानि तानि प्रणश्यन्ति प्रदक्षिणपदे पदे॥ आवाहनं न जानामि न जानामि विसर्जनम्। पूजां चैव न जानामि क्षमस्व परमेश्वर॥ प्रदक्षिणां मन्त्रपुष्पाञ्जलिं क्षमाप्रार्थनां च समर्पयामि।)",
          transliteration:
            "yajñena yajñam-ayajanta devās-tāni dharmāṇi prathamāny-āsan |\nte ha nākaṁ mahimānaḥ sacanta yatra pūrve sādhyāḥ santi devāḥ || 16 ||\n(upacāra 16: śrī bhagavate namaḥ, pradakṣiṇāṁ mantra-puṣpāñjaliṁ kṣamā-prārthanāṁ ca samarpayāmi |)",
          hindi:
            "देवताओं ने यज्ञ द्वारा यज्ञस्वरूप परम पुरुष की आराधना की; वे ही धर्म के प्रथम मौलिक विधान बने। वे महिमाशाली साधक स्वर्गलोक को प्राप्त हुए, जहाँ प्राचीन काल के साध्य और देवता निवास करते हैं। हे प्रभु! हमारे पूर्वजन्मों के समस्त पाप प्रदक्षिणा के प्रत्येक पग पर नष्ट हों। हम न आवाहन जानते हैं, न विसर्जन और न पूजा की पूर्ण विधि — हे परमेश्वर! हमें क्षमा करें और यह पुष्पांजलि स्वीकार करें।",
          english:
            "With sacrifice the deities worshipped the Sacrifice; these were the earliest primal ordinances. Those mighty ones attained the highest heaven, where the ancient Sadhyas and gods reside. Whatever sins have been committed in this lifetime or in the past, may they perish with each step of circumambulation. I know not how to invoke nor how to dismiss; forgive my shortcomings, O Supreme Lord! Offering circumambulation, floral tribute, and complete surrender.",
          commentary:
            "स्रोत: ऋग्वेद १०.९०.१६ / शुक्ल यजुर्वेद ३१.१६ एवं बौधायन गृह्यसूत्र • उपचार १६: प्रदक्षिणा, मंत्रपुष्पांजलि एवं क्षमा-प्रार्थना — पूजन की पूर्णाहुति और ईश्वर के प्रति शरणागति।"
        }
      ]
    }
  ]
};

const agnihotraData = {
  label: "नित्य अग्निहोत्र विधि (वैदिक प्रातः एवं सायं होम)",
  sourceTotal: "आश्वलायन व कात्यायन श्रौत-गृह्यसूत्र • शतपथ ब्राह्मण • वाजसनेयी संहिता",
  editionNote:
    "आश्वलायन गृह्यसूत्र (१.९–१०), कात्यायन श्रौतसूत्र (४.१२–१५), शतपथ ब्राह्मण (२.३.१) एवं गीताप्रेस नित्यकर्म पूजाप्रकाश सम्मत नित्य होम विधि",
  chapters: [
    {
      id: "agnihotra-vidhi-intro",
      title: "प्रथम खण्ड • अग्निहोत्र संकल्प, दीप प्रज्वलन एवं समिधाधान",
      items: [
        {
          number: 1,
          devanagari:
            "ॐ अग्निहोत्रं जुहुयात्स्वर्गकामः।\nसायं प्रातर्होमौ भवतः।\nप्रातर्होमेन सूर्यं तर्पयति सायंहोमेनाग्निम्॥१॥",
          transliteration:
            "oṃ agnihotraṁ juhuyāt-svarga-kāmaḥ |\nsāyaṁ prātar-homau bhavataḥ |\nprātar-homena sūryaṁ tarpayati sāyaṁ-homenāgnim || 1 ||",
          hindi:
            "कल्याण, आंतरिक शांति और दिव्यता (स्वर्ग) की अभिलाषा रखने वाले साधक को नित्य अग्निहोत्र करना चाहिए। यह होम सायंकाल (सूर्यास्त के समय) और प्रातःकाल (सूर्योदय के समय) दो समय किया जाता है। प्रातः होम से सूर्य की और सायं होम से अग्निदेव की तृप्ति व स्तुति होती है।",
          english:
            "One aspiring for heavenly spiritual elevation and universal welfare shall perform Agnihotra. The homa takes place twice daily: at evening twilight and morning dawn. Through the morning offering one honors the Sun, and through the evening offering one propitiates Agni.",
          commentary:
            "स्रोत: शतपथ ब्राह्मण २.३.१.१ एवं आश्वलायन गृह्यसूत्र १.९.१ • अग्निहोत्र सनातन धर्म का प्राचीनतम नित्य-यज्ञ है, जो वायुमंडल, प्राणशक्ति और अंतःकरण का शोधन करता है।"
        },
        {
          number: 2,
          devanagari:
            "ॐ भूर्भुवः॒ स्वद्यौरि॑व भू॒म्ना पृ॑थि॒वीव॑ वरि॒म्णा।\nतस्या॑स्ते पृथिवि देवयजनि पृ॒ष्ठेऽग्निम॑न्ना॒दम॒न्नाद्या॒याद॑धे॥२॥",
          transliteration:
            "oṃ bhūr-bhuvaḥ sva-dyaur-iva bhūmnā pṛthivīva varimṇā |\ntasyās-te pṛthivi deva-yajani pṛṣṭhe'gnim-annādam-annādyāyā-dadhe || 2 ||",
          hindi:
            "हे भूः, भुवः, स्वः स्वरूप परमेश्वर! आकाश के समान विस्तार वाले और पृथ्वी के समान विशालता वाले हे देवयजन योग्य पावन भूमि! आपके इस पृष्ठ भाग (वेदी) पर हम अन्नाद (समस्त हवि को ग्रहण करने वाले) अग्निदेव को अन्न-ऊर्जा की प्राप्ति हेतु स्थापित व प्रदीप्त करते हैं।",
          english:
            "O divine realms of Bhuh, Bhuvah, Svah! Vast as the heavens and expansive as the earth, O holy altar ground of the gods! Upon thy surface I establish the oblation-consuming sacred Agni for spiritual vigor and vital sustenance.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद वाजसनेयी संहिता ३.५ / शतपथ ब्राह्मण २.१.४ • वेदी में अग्नि स्थापना एवं दीप प्रज्वलन का वेदोक्त मंत्र।"
        },
        {
          number: 3,
          devanagari:
            "ॐ अयन्त इध्म आत्मा जातवेदस्तेनेध्यस्व वर्धस्व चेद्ध वर्धय चास्मान् प्रजया पशुभिर्ब्रह्मवर्चसेनान्नाद्येन समेधय स्वाहा।\nअग्नये जातवेदस इदं न मम॥३॥",
          transliteration:
            "oṃ ayan-ta idhma ātmā jātavedas-tenedhyasva vardhasva ceddha vardhaya cāsmān prajayā paśubhir-brahma-varcasenānnādyena samedhaya svāhā |\nagnaye jātavedasa idaṁ na mama || 3 ||",
          hindi:
            "हे सर्वज्ञ जातवेदा अग्निदेव! यह पवित्र समिधा आपकी आत्मा (शरीर) स्वरूप है। इस समिधा से आप प्रज्वलित हों और निरंतर बढ़ें। आप प्रदीप्त होकर हमें श्रेष्ठ संतानों, पशु-धनों, ब्रह्मतेज (आध्यात्मिक आभा) और शुद्ध अन्न-समृद्धि से संपन्न कर निरंतर समृद्ध करें। स्वाहा! यह आहुति जातवेदा अग्नि के लिए है, यह मेरी नहीं है।",
          english:
            "O all-knowing Jatavedas Agni! This sacred fuel log (Samidha) is Thine own self; through it blaze forth and flourish! Being kindled, cause us also to thrive with noble progeny, abundant cattle, spiritual brilliance (Brahmavarchas), and nourishment! Svaha! This is for Agni Jatavedas; it is not mine.",
          commentary:
            "स्रोत: आश्वलायन गृह्यसूत्र १.१०.१२ / पारस्कर गृह्यसूत्र २.४.२ • समिधाधान मंत्र — हवन कुंड में घृतसिक्त समिधा अर्पित करने का मुख्य मंत्र। 'इदं न मम' (यह मेरा नहीं है) अहंकार-विसर्जन का प्रतीक है।"
        }
      ]
    },
    {
      id: "agnihotra-jalaprashechana",
      title: "द्वितीय खण्ड • जल-प्रषेचन / परिषेचन मन्त्राः (वेदी पर दिशा-सिंचन)",
      items: [
        {
          number: 1,
          devanagari:
            "ॐ अदितेऽनुमन्यस्व॥१॥\n(पूर्वे जलं सिञ्चेत्।)",
          transliteration:
            "oṃ adite'numanyasva || 1 ||\n(pūrve jalaṁ siñcet |)",
          hindi:
            "हे अखण्ड चेतना रूपी देवमाता अदिति! आप पूर्व दिशा में हमारे इस पावन यज्ञ को अपनी स्वीकृति व अनुमति प्रदान करें। (हवन कुंड के पूर्व भाग में जल सिंचन करें।)",
          english:
            "O Aditi, unbounded cosmic mother! Grant Thy divine consent unto our sacrifice in the eastern quarter. (Sprinkle water on the east side of the altar.)",
          commentary:
            "स्रोत: आश्वलायन गृह्यसूत्र १.१०.१८ / गोभिल गृह्यसूत्र १.३ • अदिति अखंडता और अनंतता की प्रतीक हैं।"
        },
        {
          number: 2,
          devanagari:
            "ॐ अनुमतेऽनुमन्यस्व॥२॥\n(पश्चिमे जलं सिञ्चेत्।)",
          transliteration:
            "oṃ anumate'numanyasva || 2 ||\n(paścime jalaṁ siñcet |)",
          hindi:
            "हे अनुकूलता और सौहार्द की अधिष्ठात्री देवी अनुमति! आप पश्चिम दिशा में हमारे इस अनुष्ठान को प्रसन्नतापूर्वक स्वीकार करें। (हवन कुंड के पश्चिम भाग में जल सिंचन करें।)",
          english:
            "O Anumati, goddess of divine favor and harmony! Graciously approve our sacred ritual in the western quarter. (Sprinkle water on the west side of the altar.)",
          commentary:
            "स्रोत: आश्वलायन गृह्यसूत्र १.१०.१९ • अनुमति दैवीय सहमति और संकल्प-सिद्धि की प्रतीक हैं।"
        },
        {
          number: 3,
          devanagari:
            "ॐ सरस्वत्यनुमन्यस्व॥३॥\n(उत्तरे जलं सिञ्चेत्।)",
          transliteration:
            "oṃ sarasvaty-anumanyasva || 3 ||\n(uttare jalaṁ siñcet |)",
          hindi:
            "हे ज्ञान, विद्या और वाणी की अधिष्ठात्री देवी सरस्वती! आप उत्तर दिशा में हमारे इस यज्ञ को अपनी प्रज्ञा और कृपा से अनुप्राणित करें। (हवन कुंड के उत्तर भाग में जल सिंचन करें।)",
          english:
            "O Sarasvati, embodiment of supreme wisdom and speech! Bless this holy rite with Thy insight in the northern quarter. (Sprinkle water on the north side of the altar.)",
          commentary:
            "स्रोत: आश्वलायन गृह्यसूत्र १.१०.२० • सरस्वती बुद्धि की पवित्रता और वाणी के माधुर्य की प्रतीक हैं।"
        },
        {
          number: 4,
          devanagari:
            "ॐ देव॑ सवितः॒ प्र सु॑व य॒ज्ञं प्र सु॑व य॒ज्ञप॑तिं॒ भगा॑य।\nदि॒व्यो ग॑न्ध॒र्वः के॑त॒पूः केतं॑ नः पुनातु॒ वाच॒स्पति॒र्वाचं॑ नः स्वदतु॥४॥\n(अग्नेः सर्वतः प्रदक्षिणाकारेण जलं परिषिञ्चेत्।)",
          transliteration:
            "oṃ deva savitaḥ pra suva yajñaṁ pra suva yajñapatiṁ bhagāya |\ndivyo gandharvaḥ ketapūḥ ketaṁ naḥ punātu vācaspatir-vācaṁ naḥ svadatu || 4 ||\n(agneḥ sarvataḥ pradakṣiṇākāreṇa jalaṁ pariṣiñcet |)",
          hindi:
            "हे प्रकाशक सविता देव! इस यज्ञ को निर्विघ्न आगे बढ़ाएँ। यज्ञपति (साधक) को दिव्य सौभाग्य और ऐश्वर्य की प्राप्ति हेतु प्रेरित करें। दिव्य गंधर्व (सूर्य-किरण रूपी पावन चेतना) जो मन को पवित्र करने वाला है, हमारे अंतःकरण को पावन करे और वाणी का अधिपति वाचस्पति हमारी वाणी को मधुर व सत्य से युक्त करे। (वेदी के चारों ओर प्रदक्षिणा क्रम में जल सिंचन करें।)",
          english:
            "O Divine Savitr, inspire and further this sacrifice; inspire the sacrificer toward supreme spiritual fortune! May the celestial Gandharva, purifier of thoughts, purify our mind; and may the Lord of Speech sweeten and sanctify our words! (Sprinkle water clockwise all around the perimeter of the fire altar.)",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद ३०.१ / शतपथ ब्राह्मण • चारों ओर जल की परिधि खींचकर अग्नि को शांत और अनुष्ठान को नकारात्मक प्रभावों से सुरक्षित किया जाता है।"
        }
      ]
    },
    {
      id: "agnihotra-pratah-sayam",
      title: "तृतीय खण्ड • सायं एवं प्रातः मुख्य अग्निहोत्र आहुतियाँ तथा महाव्याहृति",
      items: [
        {
          number: 1,
          devanagari:
            "ॐ अग्नये स्वाहा।\nअग्नये इदं न मम॥१॥\n(सायं अग्निहोत्र • प्रथम आहुति • सूर्यास्त वेला)",
          transliteration:
            "oṃ agnaye svāhā |\nagnaye idaṁ na mama || 1 ||\n(sāyaṁ agnihotra • prathama āhuti)",
          hindi:
            "अग्निदेव को यह पावन हवि समर्पित है — स्वाहा! यह आहुति अग्नि के लिए है, यह मेरी नहीं है। (सायंकाल सूर्यास्त होते ही गोघृतसिक्त अक्षत की प्रथम आहुति दें।)",
          english:
            "Unto Agni be this sacred oblation — Svaha! Unto Agni this belongs; it is not mine. (First evening oblation offered exactly at sunset with unbroken rice and cow ghee.)",
          commentary:
            "स्रोत: कात्यायन श्रौतसूत्र ४.१४ / आश्वलायन गृह्यसूत्र १.९ • सूर्यास्त के समय सौर-ऊर्जा अग्नि में समाहित होती है, अतः सायं काल में प्रथम आहुति अग्निदेव को दी जाती है।"
        },
        {
          number: 2,
          devanagari:
            "ॐ प्रजापतये स्वाहा।\nप्रजापतये इदं न मम॥२॥\n(सायं अग्निहोत्र • द्वितीय आहुति • मानसिक रूप से)",
          transliteration:
            "oṃ prajāpataye svāhā |\nprajāpataye idaṁ na mama || 2 ||\n(sāyaṁ agnihotra • dvitīya āhuti)",
          hindi:
            "समस्त सृष्टि के स्रष्टा व स्वामी प्रजापति को यह आहुति समर्पित है — स्वाहा! यह आहुति प्रजापति के लिए है, यह मेरी नहीं है। (सायंकाल की द्वितीय आहुति मन ही मन प्रजापति का स्मरण करते हुए मौन या मंद स्वर में दी जाती है।)",
          english:
            "Unto Prajapati, the Creator and Sustainer of all beings, be this oblation — Svaha! Unto Prajapati this belongs; it is not mine. (Second evening oblation offered quietly in contemplation of universal consciousness.)",
          commentary:
            "स्रोत: शतपथ ब्राह्मण २.३.१ • प्रजापति सर्वव्यापी परमात्मा हैं। यह आहुति मानसिक रूप से मौन (तूष्णीम्) अर्पित की जाती है।"
        },
        {
          number: 3,
          devanagari:
            "ॐ सूर्याय स्वाहा।\nसूर्याय इदं न मम॥३॥\n(प्रातः अग्निहोत्र • प्रथम आहुति • सूर्योदय वेला)",
          transliteration:
            "oṃ sūryāya svāhā |\nsūryāya idaṁ na mama || 3 ||\n(prātaḥ agnihotra • prathama āhuti)",
          hindi:
            "सकल जगत के नेत्र और जीवनदाता भगवान् सूर्य को यह पावन हवि समर्पित है — स्वाहा! यह आहुति सूर्य के लिए है, यह मेरी नहीं है। (प्रातःकाल सूर्योदय के प्रथम किरण के साथ गोघृतयुक्त अक्षत की प्रथम आहुति दें।)",
          english:
            "Unto Surya, the supreme solar source of life and cosmic eye, be this sacred oblation — Svaha! Unto Surya this belongs; it is not mine. (First morning oblation offered precisely at sunrise.)",
          commentary:
            "स्रोत: कात्यायन श्रौतसूत्र ४.१५ / आश्वलायन गृह्यसूत्र १.९ • सूर्योदय के समय अग्नि से सौर-तेज पुनः प्रकट होता है, अतः प्रातः प्रथम आहुति भगवान् सूर्य को समर्पित होती है।"
        },
        {
          number: 4,
          devanagari:
            "ॐ प्रजापतये स्वाहा।\nप्रजापतये इदं न मम॥४॥\n(प्रातः अग्निहोत्र • द्वितीय आहुति • मानसिक रूप से)",
          transliteration:
            "oṃ prajāpataye svāhā |\nprajāpataye idaṁ na mama || 4 ||\n(prātaḥ agnihotra • dvitīya āhuti)",
          hindi:
            "समस्त ब्रह्मांड के पालक परमेश्वर प्रजापति को यह आहुति समर्पित है — स्वाहा! यह आहुति प्रजापति के लिए है, यह मेरी नहीं है। (प्रातःकाल की द्वितीय आहुति प्रजापति का ध्यान करते हुए दी जाती है।)",
          english:
            "Unto Prajapati, the cosmic Lord of creation, be this oblation — Svaha! Unto Prajapati this belongs; it is not mine. (Second morning oblation offered in silent meditation upon Prajapati.)",
          commentary:
            "स्रोत: शतपथ ब्राह्मण २.३.१ • नित्य अग्निहोत्र के दोनों समय प्रजापति को आहुति देकर जीव संपूर्ण ब्रह्मांड के साथ अपनी एकात्मता स्थापित करता है।"
        },
        {
          number: 5,
          devanagari:
            "ॐ भूः स्वाहा। अग्नये इदं न मम॥\nॐ भुवः स्वाहा। वायवे इदं न मम॥\nॐ स्वः स्वाहा। सूर्याय इदं न मम॥\nॐ भूर्भुवः॒ स्वः स्वाहा। प्रजापतये इदं न मम॥५॥\n(महाव्याहृति आहुतयः)",
          transliteration:
            "oṃ bhūḥ svāhā | agnaye idaṁ na mama ||\noṃ bhuvaḥ svāhā | vāyave idaṁ na mama ||\noṃ svaḥ svāhā | sūryāya idaṁ na mama ||\noṃ bhūr-bhuvaḥ svaḥ svāhā | prajāpataye idaṁ na mama || 5 ||",
          hindi:
            "भूः (पृथ्वी लोक व अग्नि) को स्वाहा — यह अग्नि के लिए है, मेरा नहीं। भुवः (अंतरिक्ष लोक व वायु) को स्वाहा — यह वायु के लिए है, मेरा नहीं। स्वः (द्युलोक व सूर्य) को स्वाहा — यह सूर्य के लिए है, मेरा नहीं। भूर्भुवः स्वः (तीनों लोकों के अधिपति प्रजापति) को स्वाहा — यह प्रजापति के लिए है, मेरा नहीं।",
          english:
            "Unto Bhuh (Earth & Fire) Svaha — unto Agni this belongs, not to me. Unto Bhuvah (Atmosphere & Vayu) Svaha — unto Vayu this belongs, not to me. Unto Svah (Heavens & Surya) Svaha — unto Surya this belongs, not to me. Unto Bhur-Bhuvah-Svah (Lord of the three realms, Prajapati) Svaha — unto Prajapati this belongs, not to me.",
          commentary:
            "स्रोत: आश्वलायन गृह्यसूत्र १.१०.१३ / तैत्तिरीय आरण्यक • महाव्याहृतियाँ तीनों लोकों, तीनों वेदों (ऋक्, यजुः, साम) और त्रिगुणों के संतुलन का प्रतिनिधित्व करती हैं।"
        }
      ]
    },
    {
      id: "agnihotra-gayatri-purna",
      title: "चतुर्थ खण्ड • गायत्री आहुति, स्विष्टकृत्, पूर्णाहुति एवं शांति पाठ",
      items: [
        {
          number: 1,
          devanagari:
            "ॐ भूर्भुवः॒ स्वः तत्स॑वि॒तुर्वरे॑ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि।\nधियो॒ यो नः॑ प्रचो॒दया॑त् स्वाहा।\nइदं सवित्रे इदं न मम॥१॥",
          transliteration:
            "oṃ bhūr-bhuvaḥ svaḥ tat-savitur-vareṇyaṁ bhargo devasya dhīmahi |\ndhiyo yo naḥ pracodayāt svāhā |\nidaṁ savitre idaṁ na mama || 1 ||",
          hindi:
            "उस प्राणस्वरूप, दुःखनाशक, सुखस्वरूप, श्रेष्ठ, तेजस्वी, पापनाशक, देवस्वरूप परमात्मा का हम ध्यान करते हैं। वे परमात्मा हमारी बुद्धि को सन्मार्ग पर प्रेरित करें। स्वाहा! यह आहुति सविता देव के लिए है, यह मेरी नहीं है।",
          english:
            "We meditate upon that supreme adorable effulgence of the divine Savitr, the creator and source of life. May He inspire and illumine our intellect and spiritual consciousness! Svaha! Unto Savitr this belongs; it is not mine.",
          commentary:
            "स्रोत: ऋग्वेद ३.६२.१० / शुक्ल यजुर्वेद ३६.३ • ऋषि: विश्वामित्र • देवता: सविता • छन्द: गायत्री। गायत्री मंत्र समस्त वेदों का सार है। अग्निहोत्र में गायत्री मंत्र से आहुति देने से बुद्धि में विवेक और अंतःकरण में ओज का संचार होता है।"
        },
        {
          number: 2,
          devanagari:
            "ॐ यदस्य कर्मणोऽत्यरीरिचं यद्वा न्यूनमिहाकरम्।\nअग्निष्टत्स्विष्टकृद्विद्वान् सर्वꣳ स्विष्टꣳ सुहुतं करोतु मे।\nअग्नये स्विष्टकृते सुहुतहुते सर्वप्रायश्चित्ताहुतीनां कामानां समर्धयित्रे सर्वान्नः कामान्त्समर्धय स्वाहा।\nअग्नये स्विष्टकृत इदं न मम॥२॥",
          transliteration:
            "oṃ yad-asya karmaṇo'tyarīricaṁ yad-vā nyūnam-ihākaram |\nagniṣ-tat-sviṣṭakṛd-vidvān sarvaṁ sviṣṭaṁ suhutaṁ karotu me |\nagnaye sviṣṭakṛte suhuta-hute sarva-prāyaścittāhutīnāṁ kāmānāṁ samardhayitre sarvān-naḥ kāmānt-samardhaya svāhā |\nagnaye sviṣṭakṛta idaṁ na mama || 2 ||",
          hindi:
            "इस अनुष्ठान में मुझसे अनजाने में जो कुछ अधिक हो गया हो अथवा जो कुछ न्यून रह गया हो, ज्ञानवान् स्विष्टकृत् अग्निदेव उस सबको सुहुत व परिपूर्ण करें। हमारे सभी सात्विक मनोरथों को सिद्ध करने वाले स्विष्टकृत् अग्नि को स्वाहा! यह आहुति स्विष्टकृत् अग्नि के लिए है, मेरी नहीं है।",
          english:
            "Whatever in this sacred rite I have done in excess or left incomplete, may the wise Agni Svishtakrit make it all perfectly offered and complete! Unto Agni Svishtakrit, fulfiller of aspirations, Svaha! Unto Agni Svishtakrit this belongs; it is not mine.",
          commentary:
            "स्रोत: आश्वलायन गृह्यसूत्र १.१०.२३ / पारस्कर गृह्यसूत्र १.२ • स्विष्टकृत् आहुति यज्ञ में हुई किसी भी विधि-न्यूनता अथवा प्रमाद के प्रायश्चित्त और शुद्धि हेतु अनिवार्य रूप से दी जाती है।"
        },
        {
          number: 3,
          devanagari:
            "ॐ पूर्णा दर्वि परा पत सुपूर्णा पुनरा पत।\nवस्नेव विक्रीणावहा इषमूर्जं शतक्रतो स्वाहा॥\nॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते।\nपूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते॥\nस्वाहा। ॐ ब्रह्मणे इदं न मम॥३॥",
          transliteration:
            "oṃ pūrṇā darvi parā pata supūrṇā punar-ā pata |\nvasneva vikrīṇāvahā iṣam-ūrjaṁ śatakrato svāhā ||\noṃ pūrṇam-adaḥ pūrṇam-idaṁ pūrṇāt-pūrṇam-udacyate |\npūrṇasya pūrṇam-ādāya pūrṇam-evāvaśiṣyate ||\nsvāhā | oṃ brahmaṇe idaṁ na mama || 3 ||",
          hindi:
            "हे पूर्णाहुति की करछी (दर्वि)! हवि से पूर्ण होकर तुम अग्नि में जाओ और पुनः अक्षय ऊर्जा व कल्याण से परिपूर्ण होकर हमारे पास लौट आओ। हे सहस्रों सामर्थ्य वाले प्रभु! हमें पुष्टि और ओजस् प्रदान करें। स्वाहा!\nवह परब्रह्म पूर्ण है, यह दृश्यमान जगत भी पूर्ण है। उस पूर्ण ब्रह्म से ही यह पूर्ण जगत प्रकट हुआ है। पूर्ण में से पूर्ण को निकाल लेने पर भी केवल पूर्ण ही शेष रहता है। स्वाहा! यह आहुति परब्रह्म को समर्पित है, यह मेरी नहीं है।",
          english:
            "O ladle laden full, fly forth; return unto us abundantly filled! O Hundred-powered Indra/Agni, grant us strength and divine nourishment! Svaha!\nThat unmanifest Supreme is infinite and full; this manifest cosmos is infinite and full. From the infinite fullness arises this infinite creation. Even when infinite fullness is taken from infinite fullness, fullness alone remains. Svaha! Unto Supreme Brahman this belongs; it is not mine.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद १८.२८ एवं बृहदारण्यकोपनिषद् ५.१ (शांतिपाठ) • यह पूर्णाहुति यज्ञ की परिपूर्णता और अद्वैत ब्रह्म की अनंतता का साक्षात् उद्घोष है।"
        },
        {
          number: 4,
          devanagari:
            "ॐ त्र्यायुषं जमदग्नेः कश्यपस्य त्र्यायुषम्।\nयद्देवेषु त्र्यायुषं तन्नो अस्तु त्र्यायुषम्॥\nॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः।\nवनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः शान्तिरेव शान्तिः सा मा शान्तिरेधि॥\nॐ शान्तिः शान्तिः शान्तिः॥४॥\n(यज्ञ भस्म-धारण एवं विश्व शान्ति पाठ)",
          transliteration:
            "oṃ try-āyuṣaṁ jamadagneḥ kaśyapasya try-āyuṣam |\nyad-deveṣu try-āyuṣaṁ tan-no astu try-āyuṣam ||\noṃ dyauḥ śāntir-antarikṣaṁ śāntiḥ pṛthivī śāntir-āpaḥ śāntir-oṣadhayaḥ śāntiḥ |\nvanaspatayaḥ śāntir-viśvedevāḥ śāntir-brahma śāntiḥ sarvaṁ śāntiḥ śāntir-eva śāntiḥ sā mā śāntir-edhi ||\noṃ śāntiḥ śāntiḥ śāntiḥ || 4 ||",
          hindi:
            "महर्षि जमदग्नि की तीन युगों की दीर्घायु, महर्षि कश्यप की त्र्यायु और देवताओं की जो दिव्य अमर आयु है — वह दीर्घायु, बल व तेज हमें प्राप्त हो (यज्ञ-भस्म ललाट, कंठ और भुजाओं पर धारण करें)।\nद्युलोक में शांति हो, अंतरिक्ष में शांति हो, पृथ्वी पर शांति हो, जल शांतिदायक हो, औषधियाँ शांतिप्रद हों, वनस्पतियाँ शांतिदायिनी हों, विश्वेदेव शांत हों, ब्रह्म शांत हो, सर्वत्र शांति ही शांति हो। वह शांति मुझमें भी स्थापित हो। ॐ आधिदैविक, आधिभौतिक और आध्यात्मिक त्रिविध तापों की शांति हो।",
          english:
            "May the threefold longevity of Sage Jamadagni, the threefold life of Sage Kashyapa, and the divine longevity of the deities abide in us! (Sacred Yagya bhasma is applied upon forehead, throat, and arms).\nMay peace radiate in the celestial realms, peace in the atmosphere, peace on earth, peace in waters, peace in herbs, peace in trees and vegetation! May all the deities be peaceful; may Brahman be peaceful; may all existence be bathed in peace; may peace itself be peaceful! May that very peace dwell within me! Om Peace, Peace, Peace.",
          commentary:
            "स्रोत: शुक्ल यजुर्वेद ३.६२ (भस्म धारण) एवं ३६.१७ (विश्व शान्ति सूक्त) • यज्ञ की पूर्णाहुति के उपरांत कल्याणकारी भस्म का धारण और चराचर जगत के लिए शांति की प्रार्थना।"
        }
      ]
    }
  ]
};

export const PUJA_SCRIPTURE_DATA = {
  shaiva: shaivaData,
  "puja/shaiva": shaivaData,
  shodashopachara: shodashopacharaData,
  "puja/shodashopachara": shodashopacharaData,
  agnihotra: agnihotraData,
  "yagya/agnihotra": agnihotraData,
  "yagya-sanskar/agnihotra": agnihotraData
};
