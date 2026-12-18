#!/usr/bin/env python3
"""One-off repair: restore first topics dropped in blueprints-e1.py splicing."""

FIRST = {
 '("Challenges met",': ("The succession done", ["Saqifah's deliberation and the community's consensus", "The title Khalifat Rasul Allah", "The bay'ah's meaning"]),
 '("Administrative innovations",': ("The expansions' context", ["The empires' exhaustion and Arabia's unity", "The levant and Iraq campaigns", "Jerusalem's surrender and Umar's entry"]),
 '("The standard mushaf",': ("Expansion and navy", ["North Africa and Armenia's additions", "The first Muslim navy's construction", "The empire's vastness and its strains"]),
 '("Governance under strain",': ("The election and the wars", ["The contested succession's complexity", "The Jamal and Siffin events narrated with balance", "The arbitration's controversy"]),
 '("Achievements and expansion",': ("The transition", ["The post-Ali settlement and Mu'awiya's rule", "Karbala's tragedy: narrated with dignity and sources", "The hereditary turn and its price"]),
 '("Early Abbasid governance",': ("The revolution", ["The da'wah's networks and the Khurasani armies", "The first Abbasids' consolidation", "The Umayyads' end and the memory politics"]),
 '("The translation age",': ("Institutions of learning", ["The libraries and the paper revolution", "The mosque-madrasa complexes", "The hospital and observatory sectors"]),
 '("The dynasties mapped",': ("Fragmentation honestly", ["The independent governors and the new states", "The caliph's symbolic persistence", "Fragmentation's costs and surprises"]),
 '("Golden ages",': ("Rise and amirate", ["711's crossing and the rapid advance", "Abd al-Rahman I's survivor state", "The Umayyad caliphate of Cordoba's declaration"]),
 '("Distinctive institutions",': ("Islamisation and dynasties", ["The early spread and the Berber embrace", "The Almoravids and Almohads' reform waves", "The Hafsids, Marinids and local states"]),
 '("The Ayyubid restoration",': ("The Fatimids", ["The Isma'ili mission and the North African state", "Cairo and al-Azhar's founding", "The Fatimid era's economy and culture"]),
 '("Islamdom\'s defenders",': ("The mamluk system", ["The slave-soldier institution explained without caricature", "The Bahri and Burji lines", "The system's strengths and its dilemmas"]),
 '("Interludes and pressures",': ("The Great Seljuks", ["The steppe entry and Tughril's Baghdad", "Nizam al-Mulk's vizierate and the madrasa system", "The Sunni revival's institutions"]),
 '("Classical institutions",': ("The rise", ["The frontier ghazi state's origins", "The conquest of Constantinople: 1453's hinge", "The classical age's expansion"]),
 '("The Mughals",': ("The Safavids", ["The order's turn to statehood and Iran's shi'isation", "Isfahan's splendour and the Safavid arts", "The Safavid-Ottoman rivalry's costs"]),
 '("The travellers",': ("The trade routes", ["The silk and spice arteries", "The Indian Ocean's monsoon world", "The hajj routes as infrastructure"]),
 '("The ulama\'s role",': ("The madrasa's evolution", ["From Nizamiyya to the Ottoman and Mughal systems", "The curriculum's dars-i nizami and its cousins", "The exam and licence culture"]),
 '("Interpretive debates",': ("The conflicts in context", ["The crusades, the Mongol invasions, the intra-Muslim wars", "Each with causes, courses, consequences", "The civilian cost remembered"]),
 '("Colonialism\'s reshaping",': ("The eighteenth century", ["The military-fiscal crises", "The reform tracts: Wali Allah, the Najdi movement, the Sokoto jihad", "The gunpowder empires' strains"]),
 '("Sindh\'s events",': ("Pre-conquest contacts", ["The Malabar and Gujarat coastal trade", "The early mosques as evidence", "The Cheraman tradition assessed carefully"]),
 '("Sufi networks introduced",': ("Merchant networks", ["The Arab and Gujarati traders' communities", "The port cities' cosmopolitan Islam", "The family firm networks"]),
 '("Institutions and architecture",': ("The dynasties and turns", ["The Mamluk, Khalji, Tughlaq, Sayyid and Lodi lines", "Ala al-Din's reforms and Muhammad Tughlaq's experiments", "Timur's sack and the twilight"]),
 '("Institutions and syntheses",': ("The arc", ["Babur and Humayun's beginnings", "Akbar's synthesis and its debates", "Jahangir, Shah Jahan and the aesthetic peak", "Aurangzeb's reign and the strains"]),
 '("Curriculum\'s evolution",': ("The madrasa forms", ["The early seminaries and the Farangi Mahal", "The network before and after 1857", "The mosque-school continuum"]),
 '("The sufi contribution",': ("Orders and saints", ["The chishti luminaries: from Gharib Nawaz to Nizamuddin", "The qadiri, naqshbandi and suhrawardi presences", "The regional saints' map"]),
 '("Major works and fatwa traditions",': ("Transplantation and growth", ["The Central Asian teachers' arrival", "The localisation of Hanafi practice", "The courts and the fatwa benches"]),
 '("The synthesis continued",': ("The life and project", ["The pilgrimage journey and the scholarly preparation", "Hujjatullah al-Baligha's vision (link D03)", "The Qur'an's Persian translation and its controversy"]),
 '("1857 and aftermath",': ("The rule's establishment", ["From trade to tax to territory", "The legal pluralism engineered by the colonial state", "The Muslims' post-Mughal position"]),
 '("The Ahl-e-Sunnat response",': ("Deoband's project", ["The 1866 founding and the seminary's method", "The reformist tasawwuf of the early Deoband masters", "The network's growth and the tabligh connection noted"]),
 '("Institutions and service",': ("The life and scholarship", ["The prodigy's formation and the vast corpus", "The fatawa's method and its breadth", "The defence works and the kalam engagements"]),
 '("Press and publishing",': ("Educational movements", ["Aligarh's modernist college and its debate", "Nadwat al-Ulama's bridge curriculum", "The madrasa-modern school spectrum"]),
 '("The three-states reality",': ("Partition honestly", ["The politics' chronology compressed and sourced", "The violence's human cost remembered without weaponisation", "The migration's two-way tragedy"]),
 '("Identity debates",': ("Memory sites", ["The shrines, the seminaries and the monuments", "The calendar's commemorations", "The contested memories held with adab"]),
 '("Islamic civilisation\'s uniting features",': ("Civilisation defined", ["A society's total achievement: material, intellectual, spiritual", "The city-and-writing markers", "Civilisations as conversations across time"]),
 '("The synthesis method",': ("The formative resources", ["The Qur'an and Sunnah as the seedbed", "The inherited cultures' contributions", "The conquered societies' expertise absorbed"]),
 '("The strategy elements",': ("The story", ["The Abbasid court's commissions", "The translator families: the Bukhtishu and Hunayn", "The Greek, Persian, Sanskrit and Syriac streams"]),
 '("The cluster model",': ("The great libraries", ["The House of Wisdom's record assessed", "Cordoba's and Cairo's collections", "The endowment-funded private libraries"]),
 '("Numerals and trigonometry",': ("The algebra revolution", ["Al-jabr's book and its method's shift", "From rhetorical to symbolic mathematics", "The applications: inheritance, commerce, surveying"]),
 '("Instruments and tables",': ("The observatory", ["Maragha and Samarkand's great observatories", "The instrument workshops: the astrolabe family", "The royal patrons and the research teams"]),
 '("The canon\'s authority",': ("The bimaristan", ["The wards-by-illness organisation", "The training and licensing of physicians", "The charitable endowment's funding model"]),
 '("Mechanics and statics",': ("The optics revolution", ["Vision's mechanism corrected", "The experimental method's showcase", "The camera obscura's demonstrations"]),
 '("Material technologies",': ("Jabir's laboratory", ["The apparatus and the careful method", "The acids' and distillation's discoveries", "The experiment's documentation habit"]),
 '("The travellers as data",': ("The geographers", ["Al-Idrisi's world map's accuracy", "Al-Biruni's measured geography", "Yaqut's gazetteer's scale"]),
 '("Hydraulic and civil engineering",': ("The agricultural revolution", ["The crop exchanges across the civilisation", "The agronomy manuals' empirical care", "The garden culture's water engineering"]),
 '("The urban design",': ("The regional styles", ["From the hypostyle mosque to the domed Ottoman", "The muqarnas and the decorative grammar", "The Mughal synthesis's gardens and tombs"]),
 '("Aniconism\'s consequences",': ("Calligraphy's supremacy", ["The scripts' evolution from kufi to thuluth and nastaliq", "The Qur'an manuscript as supreme object", "The calligrapher's spiritual discipline"]),
 '("The Urdu and Turkish rise",': ("The classical canons", ["The Arabic tradition: from the muallaqat to maqamat", "The Persian epic: the shahnameh and the masnavi tradition", "The court and sufi literatures' interplay"]),
 '("Commercial instruments",': ("The merchant networks", ["The karimi merchants of the Indian Ocean", "The Silk Route's Muslim middlemen", "The merchant families' letters and risk management"]),
 '("The scholar\'s path",': ("The full ladder", ["The kuttab's childhood literacy", "The madrasa's higher curriculum", "The circle and the majlis as lifelong learning"]),
 '("With Europe and Africa",': ("With China and India", ["The paper and silk dialogues", "The mathematics and astronomy exchanges", "The medicine's two-way traffic"]),
 '("Decline and renewal",': ("The living inheritances", ["The daily global inheritances: numerals, words, institutions", "The intellectual inheritances: methods and disciplines", "The spiritual-cultural inheritances"]),
}


def main():
    path = 'blueprints-e1.py'
    src = open(path).read()
    lines = src.split('\n')
    out = []
    repaired = 0
    for i, line in enumerate(lines):
        key = line.strip()
        if (line.startswith('    ("') and key in FIRST
                and i > 0 and lines[i - 1].rstrip().endswith('],')):
            title, subs = FIRST[key]
            subs_literal = ', '.join('"%s"' % s for s in subs)
            out.append('    [("%s",' % title)
            out.append('      [%s]),' % subs_literal)
            out.append('     ' + key)
            repaired += 1
        else:
            out.append(line)
    open(path, 'w').write('\n'.join(out))
    print('repaired', repaired, 'entries')


if __name__ == '__main__':
    main()
