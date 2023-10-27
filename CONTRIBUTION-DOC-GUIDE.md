# Contribute to documenatation

1. სად არის დოკუმენტაცია და როგორ
2. როგორი ცვლილება დახმარება გვჭირდება
3. კონტრიბუტცია: სად შეცვალოს, როგორ ჩაამატოს, დასაბილდია რამე?

## Welcome

Welcome and thank you for giving such attention to project! 
In this file you'll see how documentation is organized, changes and improvements it could benefit from and how to make those changes technically.

## Where is documentation files, how it's content is organized and why
დოკუმენტაცია არის გიტის რეპოს რიდმი მარკდაუნ ფაილებში /doc დირექტორიაში, ყველა ფაილის სახელწოდება ესეთ ფორმატშია: "მთავარი სექციის სახელი - ქვე სექციის სახელი" , მარკდაუნი მარტივია სამუშაოდ, ბევრი ედიტორი არსებობს, მე ვიყენბ StackEditor-ს. ყველა ფაილის შიგთავსის ფორმატი ესეთია

* მოკლე აღწერა რახდება ამ ფაილში
* სარჩევი
* საკითხები 

Documentation is inside repository's /docs directory, it's just markdown files, all files have name in following format "< Section name inside documentation > - < subsection name > ", markdown is simple to work with, you can work with github's own markdown editor or pick up any of your favorite markdown editor with GFM support, for me personally it's StackeEdit, Each markdown file has following format:

* Short description of section's content
* Table of content 
* Sections with description

## What kind of improvement documentation could benefit from?
ნებისმიერი ცვლილება რომელიც დოკუმენტაციას უფრო მარტივს, სრულყოფილს გახდის და შედეგად მკითხველს გაუადვილდება HEFE-ს აღქმა და შესწავლა.

Answer is any kind of change that you think it might improve it in terms of perceiving  and learning HEFE easily, quickly, **but before hop into changing something, it could be better to start discussion about it or maybe chat in discord**.

## Contribution: Where to change it, how and technically wise what you have to do
აიღე ნებისმიერი რიდმი ფაილი და დააედიტე იქვე გიტის ედიტორით ან რაიმე სხვა მარკაფ ედიტორით რომელსაც GFM მხარდაჭერა აქვს, მაგალითად StackEdit, XYZ და სხვა. 
თუ ახალი სექციის ან ქვე სექციის შექმნა არის საჭირო, შექმენით ახალი ფაილი /doc დირექტორიაში , ფორმატით "სექციის სახელი - ქვე სექციის სახელი", დააკომიტეთ ცვლილები შემდეგი მესიჯ ფორმატით: "Documentation - type of improvement" და გამოაგზავნეთ PR, PR -ის მიღებისთანავე ავტომუტარად აისახება ცვლილება ვებსაიტზეც.

If you plan to change already existing content from documentation:
* Pickup any makrdown file from /docs directory 
* Edit it inside git markdown editor or use any markdown editor with GFM support (StackEdit...)
* Commit changes with following commit message format: "Documentation: < changes made to documentation simply >"
* Send PR 

If you plan to create new content: section or subsection, inside documentation:
* Create new markdown file inside /docs directory with following name format: "< Section name > - < Subsection name >"
* Edit content inside file as usual
* Commit changes with following commit message format: "Documentation: < changes made to documentation simply >"
* Send PR 

Rules:
* Make new branch for your changes, with following name format: "< Name of part of the project you're changing > - < change name shortly >", for example for documentation it could be: "Documentation-welcome-message" 
* Have a clear, short, simple commit messages

After merging PR with main branch, changes will be automatically displayed on < documentation website > as well.
