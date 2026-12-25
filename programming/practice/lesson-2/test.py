# users = {1: {
#     'name': 'John Smith',
#     'age': '22',
#     'projects': {
#         'id': 1,
#         'name': 'Super Soldier',
#         'priority': 5
#     }
# }}
# for key, value in users.items():
#     print(value)



# users = {
#     1: {
#         'name': 'John Smith',
#         'age': 22,
#         'projects': {
#             'id': 1,
#             'name': 'Super Soldier',
#             'priority': 5
#         }
#     }
# }

# for key, value in users.items():
#     print(value)


# text = "apple banana apple orange banana apple grape orange"
# answer = {}
# words = text.split(' ')
# for word in words:
#     if word in answer:
#         answer[word] += 1
#     else:
#         answer[word] = 1
# sorted_words = sorted(answer, key=answer.get)
# most_common = sorted_words[-1]
# second_most = sorted_words[-2]
# least_common = sorted_words[0]
# second_least = sorted_words[1]



# print("Most common word:", most_common, answer[most_common])
# print("Second most common word:", second_most, answer[second_most])

# print("Least common word:", least_common, answer[least_common])
# print("Second least common word:", second_least, answer[second_least])



least_appeared_word = []
most_appeared_word = []
max = 0
min = 1
for key, value in answer.items():
    if value < min and value > 0:
        min = value
    if max < value:
        max = value
for key, value in answer.items():
    if value == max:
        most_appeared_word.append(key)
    if value == min:
        least_appeared_word.append(key)
print(least_appeared_word, min)
print(most_appeared_word, max)