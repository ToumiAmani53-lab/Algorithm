VAR
c:Character;
length,word,vowels;
BEGIN
length:=0;
word:=1;
vowels:=0;
READ(c)
while c <> "." DO
length=length+1;
if c=" " ;
word=word+1;
if c="a", c="e", c="i", c="u" or c="A", c="E", c="I", c="U";
vowels=vowels+1;
READ(c);
length=length+1
end;
Write(length)
Write(word)
Write(vowels)
