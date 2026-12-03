# Khmer Chinese Drama Translator Pro

គម្រោង Android សម្រាប់បកប្រែរឿងភាគចិនទៅជាភាសាខ្មែរ។

## ស្ថានភាព
នេះជាគម្រោងគ្រោងដំបូង (starter project) មិនមែន APK ដែលបាន Build ឬសេវា AI ដែលបានតភ្ជាប់រួចទេ។

## គោលដៅមុខងារ
- ជ្រើសរើសវីដេអូពីទូរស័ព្ទ
- បំបែកវីដេអូវែងជាផ្នែកៗ និងរក្សាទុកស្ថានភាពការងារ
- Speech-to-text ភាសាចិន → បកប្រែជាខ្មែរ
- Khmer TTS / សំឡេងតាមតួអង្គ (ប្រើសំឡេងដែលមានអាជ្ញាបណ្ណ ឬការយល់ព្រម)
- OCR ចាប់អក្សរចិនក្នុងស៊ុមវីដេអូ → ព្រិល/បិទ → ដាក់អក្សរខ្មែរ
- បង្កើតចំណងជើងរឿងដោយ AI
- នាំចេញ MP4 និង SRT
- UI បញ្ឈរ 9:16

## សុវត្ថិភាព API
កុំដាក់ API key ក្នុង APK ឬ frontend។ រក្សា keys នៅ server environment variables។ កុំប្តូរ keys ដើម្បីគេចវេះពី quota; ប្រើ failover តែសម្រាប់ keys/accounts ដែលមានសិទ្ធិ និងគោរព rate limits។

## Build
Workflow នៅ `.github/workflows/android-apk.yml` នឹង Build APK ពេល push ទៅ GitHub។ ត្រូវបើក Actions និងពិនិត្យ build logs។ 
